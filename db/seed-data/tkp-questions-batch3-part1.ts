import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 3 (Tingkat Sulit / HOTS Lanjutan) — TKP Bagian 1 (TKP-091 s.d. TKP-112)
 * Fokus: Dilema layanan berlapis dengan opsi yang sama-sama tampak baik (poin 4 vs 5 tipis).
 * Pelayanan Publik (8), Jejaring Kerja (7), Sosial Budaya (7)
 */
export const TKP_QUESTIONS_BATCH_3_PART_1: SeedQuestion[] = [
  // -------------------- PELAYANAN PUBLIK (TKP-091 s.d. TKP-098) --------------------
  {
    code: "TKP-091",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Dua warga datang bersamaan ke loket pelayanan darurat: satu orang ibu hamil tua yang tampak pusing membutuhkan surat rujukan jaminan kesehatan hari itu juga, sementara satu orang lainnya adalah jurnalis lokal yang sejak pagi sudah menunggu dan mengancam akan memberitakan layanan lambat jika tidak segera dilayani. Sementara itu antrean reguler tetap berjalan. Keputusan pelayanan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mendahulukan jurnalis tersebut demi mencegah pemberitaan negatif terhadap citra instansi.",
        points: 1,
      },
      {
        key: "B",
        text: "Menjelaskan dengan tenang dan sopan kepada jurnalis mengenai prosedur prioritas kelompok rentan (ibu hamil/darurat medis), segera melayani ibu hamil melalui jalur prioritas SOP, dan memastikan jurnalis segera terlayani tuntas pada giliran berikutnya tanpa diskriminasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Tetap melayani sesuai urutan nomor antrean tanpa jalur prioritas agar tidak ada yang protes.",
        points: 2,
      },
      {
        key: "D",
        text: "Segera melayani ibu hamil terlebih dahulu tanpa menjelaskan apa pun kepada jurnalis karena itu sudah sesuai aturan.",
        points: 4,
      },
      {
        key: "E",
        text: "Meminta atasan keluar ruangan untuk menghadapi jurnalis sementara saya menunggu arahan.",
        points: 3,
      },
    ]),
    explanation:
      "Pelayanan publik tingkat tinggi menuntut ketegasan menegakkan SOP prioritas kemanusiaan tanpa tunduk pada tekanan, sekaligus menjaga komunikasi transparan dan profesional kepada seluruh pengguna layanan.",
  },
  {
    code: "TKP-092",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Kebijakan baru pemerintah pusat mewajibkan verifikasi biometrik daring untuk pencairan bantuan sosial. Di lapangan, Anda mendapati seorang buruh harian yang sidik jarinya aus akibat pekerjaan kasar berulang kali gagal terverifikasi sistem, padahal ia memenuhi syarat dan sangat membutuhkan bantuan tersebut. Langkah solutif paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak pencairan karena sistem komputer menolak sidik jarinya dan aturan pusat tidak boleh diubah.",
        points: 1,
      },
      {
        key: "B",
        text: "Menggunakan mekanisme verifikasi alternatif resmi (pengenalan wajah/verifikasi dokumen kependudukan & berita acara manual sesuai pedoman pengecualian) agar hak warga terpenuhi, sekaligus melaporkan kendala teknis tersebut ke pusat untuk penyempurnaan sistem.",
        points: 5,
      },
      {
        key: "C",
        text: "Mencairkan bantuan langsung tanpa verifikasi tambahan apa pun atas dasar rasa kasihan.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengarahkan warga tersebut untuk terus mencoba memindai jari lainnya di hari berikutnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Memproses melalui mekanisme verifikasi alternatif resmi saat itu saja tanpa mencatat umpan balik perbaikan sistem.",
        points: 4,
      },
    ]),
    explanation:
      "Pelayanan berorientasi hasil dan kepatuhan tidak kaku pada kegagalan alat: hak warga dipenuhi lewat prosedur pengecualian resmi yang akuntabel, lalu kendala dilapangan dijadikan masukan perbaikan sistemik.",
  },
  {
    code: "TKP-093",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda mengetahui bahwa standar waktu penyelesaian izin yang tertera pada maklumat layanan adalah 5 hari kerja, tetapi unit Anda sebenarnya sering menyelesaikannya dalam 2 hari kerja hanya untuk pemohon yang rajin menanyakan progres via telepon, sementara pemohon yang pasif menunggu hingga hari ke-5. Evaluasi dan langkah perbaikan paling tepat menurut Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menganggap kondisi tersebut sudah baik karena tidak ada berkas yang melewati batas 5 hari kerja.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengusulkan standardisasi antrean otomatis berbasis urutan masuk (FIFO) dan notifikasi digital proaktif bagi seluruh pemohon, serta meninjau pemangkasan SLA resmi menjadi lebih cepat secara setara untuk semua.",
        points: 5,
      },
      {
        key: "C",
        text: "Sengaja menahan seluruh berkas agar baru diserahkan tepat pada hari ke-5 supaya semua rata.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta petugas agar tidak membedakan pemohon yang sering menelpon dengan yang pasif.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyarankan pemohon di papan pengumuman agar aktif menelpon jika ingin lebih cepat selesai.",
        points: 3,
      },
    ]),
    explanation:
      "Layanan prima menuntut kesetaraan kecepatan (equal treatment) dan peningkatan standar berkelanjutan melalui sistem FIFO transparan, bukan memperlambat layanan atau bergantung pada keaktifan lobi pemohon.",
  },
  {
    code: "TKP-094",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Sebuah desa terpencil yang baru terkena longsor terisolasi akses jalannya sehingga warga tidak dapat mendatangi kantor kecamatan untuk mengurus dokumen kependudukan yang hilang terbawa bencana, padahal dokumen itu diperlukan untuk pengajuan bantuan pemulihan. Sebagai pejabat pelayanan kependudukan, inisiatif terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menunggu jalan selesai diperbaiki terlebih dahulu karena perangkat perekaman ada di kantor.",
        points: 2,
      },
      {
        key: "B",
        text: "Menginisiasi layanan jemput bola terpadu bersama BPBD dan perangkat desa menggunakan perangkat perekaman portabel dengan prosedur percepatan dokumen terdampak bencana sesuai ketentuan.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta kepala desa mengumpulkan fotokopi berkas warga untuk dibawa ke kantor kecamatan.",
        points: 3,
      },
      {
        key: "D",
        text: "Membuka loket khusus bagi warga desa tersebut di kantor kecamatan begitu akses jalan terbuka.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyampaikan bahwa hilangnya dokumen akibat bencana berada di luar tanggung jawab dinas.",
        points: 1,
      },
    ]),
    explanation:
      "Pelayanan proaktif (jemput bola terpadu) saat kondisi luar biasa membuktikan kehadiran nyata negara dan mempercepat pemulihan hak dasar warga terdampak bencana.",
  },
  {
    code: "TKP-095",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang warga datang mengajukan keberatan tertulis atas keputusan penolakan izin usahanya dengan melampirkan bukti tambahan yang sebelumnya belum sempat ia serahkan. Rekan Anda menyarankan menolak mentah-mentah karena surat keputusan penolakan sudah terlanjur ditandatangani pimpinan minggu lalu. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengikuti saran rekan agar tidak merepotkan pimpinan merevisi surat keputusan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerima pengajuan keberatan secara terbuka sesuai mekanisme upaya administratif, memeriksa validitas bukti baru secara objektif, dan menyampaikan telaah rekomendasi transparan kepada pimpinan untuk keputusan yang adil.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta warga mengajukan gugatan langsung ke pengadilan saja agar tidak perlu diperiksa ulang di kantor.",
        points: 2,
      },
      {
        key: "D",
        text: "Menerima berkas keberatan dan menyimpannya sampai jadwal rapat evaluasi bulanan tiba.",
        points: 3,
      },
      {
        key: "E",
        text: "Memeriksa bukti baru tersebut lalu menyarankan warga mendaftar ulang dari awal tanpa mengajukan keberatan.",
        points: 4,
      },
    ]),
    explanation:
      "Asas pemerintahan yang baik (AUPB) menjamin hak warga mengajukan keberatan administratif dan memperoleh telaah objektif berbasis bukti baru secara adil dan tepat waktu.",
  },
  {
    code: "TKP-096",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda bertugas mengelola pusat panggilan (call center) layanan pajak daerah. Seorang wajib pajak lanjut usia menelepon dengan bingung dan berkali-kali menanyakan hal yang sama tentang cara pembayaran daring, sementara rata-rata durasi panggilan menjadi salah satu indikator kinerja (KPI) harian Anda. Sikap terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memutus sambungan secara halus dengan alasan waktu panggilan sudah melewati batas KPI.",
        points: 1,
      },
      {
        key: "B",
        text: "Tetap sabar memandu langkah demi langkah dengan bahasa sederhana hingga beliau benar-benar paham atau menginformasikan alternatif pembayaran terdekat yang lebih mudah, lalu mengusulkan panduan khusus ramah lansia ke tim layanan.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta beliau menyuruh anaknya saja yang menelepon kembali agar komunikasi lebih cepat.",
        points: 2,
      },
      {
        key: "D",
        text: "Membacakan ulang panduan standar dengan cepat lalu mengirimkan tautan panduan tertulis via SMS.",
        points: 3,
      },
      {
        key: "E",
        text: "Tetap sabar memandu beliau sampai selesai meskipun melampaui target rata-rata durasi panggilan.",
        points: 4,
      },
    ]),
    explanation:
      "Esensi pelayanan publik adalah tuntasnya kebutuhan warga (substansi), bukan sekadar mengejar angka durasi panggilan. Poin 5 melampaui sekadar sabar dengan memberi opsi mudah sekaligus perbaikan sistemik ramah lansia.",
  },
  {
    code: "TKP-097",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Menjelang libur panjang nasional, diperkirakan terjadi lonjakan permohonan layanan paspor/dokumen perjalanan hingga dua kali lipat dari hari biasa. Sebagai kepala subbagian pelayanan, langkah antisipatif paling efektif yang Anda siapkan sejak jauh hari adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menunggu lonjakan benar-benar terjadi baru meminta pegawai lembur mendadak.",
        points: 2,
      },
      {
        key: "B",
        text: "Menganalisis tren data lonjakan tahun sebelumnya, menambah kuota antrean terjadwal daring, mengatur rotasi petugas lintas loket beserta layanan akhir pekan terukur, serta menginformasikan jadwal jauh-jauh hari ke publik.",
        points: 5,
      },
      {
        key: "C",
        text: "Mempertahankan kuota harian tetap sama agar beban kerja petugas tidak bertambah.",
        points: 1,
      },
      {
        key: "D",
        text: "Menghimbau masyarakat lewat media sosial agar tidak bepergian saat libur panjang.",
        points: 3,
      },
      {
        key: "E",
        text: "Menambah satu jam operasional setiap sore pada minggu terakhir sebelum libur.",
        points: 4,
      },
    ]),
    explanation:
      "Manajemen layanan publik prediktif berbasis data kapasitas, pengaturan SDM terencana, dan komunikasi publik dini mencegah penumpukan antrean tanpa mengorbankan kualitas layanan.",
  },
  {
    code: "TKP-098",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang pemohon menuduh petugas loket rekan Anda bertindak tidak sopan dan lamban di hadapan banyak warga di ruang tunggu. Rekan Anda tampak terpancing emosi dan hampir membalas dengan nada tinggi. Sebagai sesama petugas di lokasi tersebut, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membela rekan saya dengan ikut meninggikan suara agar pemohon menghormati petugas.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera menengahi dengan tenang, mengambil alih sementara komunikasi pemohon secara ramah di ruang mediasi/sisi loket agar suasana kondusif, menuntaskan layanan pemohon, lalu berdiskusi evaluatif secara empatik dengan rekan.",
        points: 5,
      },
      {
        key: "C",
        text: "Diam dan fokus pada loket sendiri agar tidak ikut terseret perselisihan.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyalahkan rekan saya di hadapan pemohon agar kemarahan pemohon cepat mereda.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta pemohon tenang dan menawarkan untuk saya layani di loket saya sendiri.",
        points: 4,
      },
    ]),
    explanation:
      "De-eskalasi konflik di ruang publik harus menjaga kenyamanan warga lain, menuntaskan kebutuhan pemohon, serta melindungi profesionalisme tim melalui evaluasi internal yang santun (tidak mempermalukan rekan di depan umum).",
  },

  // -------------------- JEJARING KERJA (TKP-099 s.d. TKP-105) --------------------
  {
    code: "TKP-099",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam gugus tugas lintas kementerian penyusunan regulasi ekonomi digital, dua kementerian besar bersikukuh bahwa kewenangan pengawasan harus berada di bawah instansi mereka masing-masing sehingga rapat menemui jalan buntu selama dua pekan. Sebagai perwakilan tim teknis, usulan kolaboratif paling konstruktif yang Anda tawarkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memihak kementerian yang memiliki anggaran terbesar agar keputusan segera diketok.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengusulkan pemetaan matriks kewenangan berbasis mandat undang-undang dan keunggulan teknis masing-masing melalui skema pengawasan terpadu (joint supervision) dengan satu portal pelaporan bagi pelaku usaha.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengusulkan penundaan penerbitan regulasi hingga tahun depan sampai keduanya sepakat sendiri.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyerahkan sepenuhnya keputusan perebutan kewenangan tersebut kepada pimpinan rapat.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengusulkan pembagian wilayah provinsi agar masing-masing kementerian mengawasi daerah berbeda.",
        points: 4,
      },
    ]),
    explanation:
      "Jejaring kerja tingkat lanjut mengatasi ego sektoral bukan dengan membagi-bagi secara terpisah, melainkan membangun tata kelola bersama (whole-of-government) berbasis mandat hukum yang justru memudahkan masyarakat/pelaku usaha.",
  },
  {
    code: "TKP-100",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Unit Anda bergantung pada pasokan data dari mitra pemerintah kabupaten di 15 daerah. Tiga kabupaten konsisten mengirimkan data terlambat dan tidak lengkap sehingga menghambat laporan nasional. Setelah diselidiki, ternyata operator di tiga daerah tersebut baru berganti dan belum memahami aplikasi pelaporan. Langkah terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengirim surat teguran keras bertembusan gubernur kepada tiga kabupaten tersebut setiap bulan.",
        points: 2,
      },
      {
        key: "B",
        text: "Menyelenggarakan klinik pendampingan daring khusus bagi operator baru di tiga daerah tersebut, menyediakan modul ringkas serta grup konsultasi cepat, dan membangun mekanisme serah terima pengetahuan saat pergantian operator.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengecualikan data ketiga kabupaten tersebut dari laporan nasional disertai catatan merah.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengirimkan file buku manual aplikasi via email kepada operator baru tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Menghubungi operator baru tersebut satu per satu lewat telepon untuk membantu input bulan ini saja.",
        points: 4,
      },
    ]),
    explanation:
      "Pemberdayaan mitra (capacity building) dan pencegahan masalah berulang saat rotasi SDM jauh lebih efektif membangun jejaring kerja berkelanjutan daripada sekadar teguran administratif atau bantuan insidental.",
  },
  {
    code: "TKP-101",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Seorang mitra swasta dalam program tanggung jawab sosial (CSR) pembangunan taman baca desa menginginkan pemasangan logo perusahaannya berukuran sangat besar yang melanggar aturan tata ruang estetika desa dan terkesan seperti iklan komersial penuh. Sikap Anda sebagai koordinator kemitraan pemda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyetujui saja agar perusahaan tidak membatalkan bantuan dana pembangunan taman baca.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengapresiasi kontribusi mitra, menjelaskan batasan regulasi ruang publik secara transparan, lalu menawarkan alternatif bentuk pengakuan yang elegan dan patuh aturan (seperti prasasti peresmian dan publikasi bersama).",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung membatalkan kerja sama CSR secara sepihak karena dianggap melanggar etika.",
        points: 2,
      },
      {
        key: "D",
        text: "Menolak pemasangan logo sama sekali tanpa menawarkan bentuk apresiasi lain kepada mitra.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta mitra memperkecil ukuran logonya sesuai batas aturan tanpa mendiskusikan bentuk apresiasi alternatif.",
        points: 4,
      },
    ]),
    explanation:
      "Negosiasi kemitraan yang matang menjaga kepatuhan hukum ruang publik sekaligus memelihara hubungan jangka panjang dengan mitra melalui solusi menang-menang (win-win).",
  },
  {
    code: "TKP-102",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda tergabung dalam tim inovasi lintas bidang yang anggotanya memiliki kepribadian sangat kontras: satu anggota sangat dominan berbicara dan kerap memotong pendapat orang lain, sementara dua anggota teknis yang brilian menjadi pasif dan enggan menyampaikan gagasan. Sebagai fasilitator rapat tim, langkah Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkan anggota yang dominan memimpin diskusi agar rapat cepat menghasilkan keputusan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerapkan aturan main diskusi setara (seperti giliran bicara terstruktur atau curah gagasan tertulis anonim sebelum pembahasan), mengapresiasi antusiasme anggota dominan secara santun, dan secara aktif mengundang perspektif anggota teknis.",
        points: 5,
      },
      {
        key: "C",
        text: "Menegur anggota yang dominan secara keras di depan tim agar ia diam sepanjang rapat.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta anggota teknis mengirimkan idenya lewat pesan pribadi kepada saya saja setelah rapat.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengeluarkan anggota yang dominan dari tim inovasi agar suasana lebih tenang.",
        points: 3,
      },
    ]),
    explanation:
      "Fasilitasi kolaborasi yang efektif menciptakan ruang psikologis aman (psychological safety) agar setiap keahlian dalam tim terserap optimal tanpa mematikan semangat anggota yang vokal.",
  },
  {
    code: "TKP-103",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Setelah Anda berhasil menyelesaikan proyek kolaborasi dengan tim dari kementerian lain, masa tugas gugus tugas resmi berakhir. Bagaimana cara terbaik menjaga nilai strategis jejaring kerja tersebut untuk kebutuhan pelayanan publik di masa depan?",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung keluar dari seluruh grup komunikasi dan tidak perlu berhubungan lagi karena proyek sudah selesai.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyampaikan apresiasi penutup, mendokumentasikan direktori narahubung serta pembelajaran bersama (lessons learned), dan sesekali berbagi pembaruan praktik baik yang relevan secara profesional.",
        points: 5,
      },
      {
        key: "C",
        text: "Baru menghubungi mereka kembali bertahun-tahun kemudian hanya ketika membutuhkan bantuan mendesak.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyimpan nomor kontak mereka di ponsel pribadi tanpa dokumentasi untuk unit kerja.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengucapkan terima kasih singkat di hari terakhir rapat lalu mengarsipkan dokumen pribadi saja.",
        points: 3,
      },
    ]),
    explanation:
      "Jejaring kerja institusional tidak berhenti saat proyek usai—mendokumentasikan kontak dan lessons learned serta memelihara komunikasi profesional membuat kolaborasi berikutnya jauh lebih cepat dan kokoh.",
  },
  {
    code: "TKP-104",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam pelaksanaan program penanganan stunting lintas sektor (dinas kesehatan, dinas sosial, perangkat desa, dan PKK), terjadi saling lempar tanggung jawab ketika angka capaian di satu kecamatan menurun. Sebagai koordinator lapangan, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyusun laporan yang menyalahkan dinas kesehatan sebagai penanggung jawab utama.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengajak seluruh unsur duduk bersama menelaah data by-name by-address tanpa saling menyalahkan, memetakan celah intervensi (gizi, sanitasi, edukasi), dan menyepakati rencana aksi terpadu beserta penanggung jawab terukur.",
        points: 5,
      },
      {
        key: "C",
        text: "Menjalankan tugas unit saya sendiri saja dengan lebih giat tanpa mengoordinasikan pihak lain.",
        points: 3,
      },
      {
        key: "D",
        text: "Meminta masing-masing instansi membuat laporan pembelaan tertulis kepada bupati.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengadakan rapat evaluasi untuk mengingatkan kembali pembagian tugas awal masing-masing dinas.",
        points: 4,
      },
    ]),
    explanation:
      "Kolaborasi berorientasi dampak (outcome-based) mengubah pola saling menyalahkan menjadi analisis data bersama dan rencana aksi konvergen yang jelas indikatornya.",
  },
  {
    code: "TKP-105",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Seorang rekan dari bidang pengadaan secara informal memberi tahu Anda bahwa salah satu vendor aplikasi yang hendak bermitra dengan bidang Anda memiliki rekam jejak keterlambatan serius di proyek lain tahun lalu. Sikap profesional Anda dalam merespons informasi jejaring internal ini adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung mendiskualifikasi vendor tersebut secara sepihak berdasarkan obrolan informal saja.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengapresiasi peringatan dini tersebut, lalu memverifikasinya secara objektif melalui catatan evaluasi kinerja penyedia resmi (e-katalog/daftar hitam/berita acara) agar keputusan seleksi tetap akuntabel dan berbasis bukti.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikan informasi tersebut karena bukan berasal dari surat dinas resmi.",
        points: 1,
      },
      {
        key: "D",
        text: "Menyebarkan rumor tentang vendor tersebut ke seluruh panitia seleksi sebelum mengecek datanya.",
        points: 3,
      },
      {
        key: "E",
        text: "Mencatat informasi tersebut sebagai perhatian pribadi selama proses evaluasi penawaran.",
        points: 4,
      },
    ]),
    explanation:
      "Jejaring kerja sehat menghargai peringatan dini antarrekan sembari tetap menjunjung objektivitas verifikasi bukti resmi dalam pengambilan keputusan publik.",
  },

  // -------------------- SOSIAL BUDAYA (TKP-106 s.d. TKP-112) --------------------
  {
    code: "TKP-106",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda ditempatkan sebagai kepala unit pelaksana teknis di daerah yang masyarakatnya sangat menjunjung struktur musyawarah adat, sementara di sisi lain terdapat kelompok pemuda lokal terdidik yang menuntut keterlibatan langsung dalam perumusan program desa karena merasa aspirasi mereka kurang terwakili. Pendekatan sosial budaya terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Hanya melibatkan tokoh adat agar tidak merusak tatanan tradisi yang sudah ada.",
        points: 2,
      },
      {
        key: "B",
        text: "Hanya melibatkan kelompok pemuda karena mereka lebih memahami teknologi dan perencanaan modern.",
        points: 1,
      },
      {
        key: "C",
        text: "Menghormati forum adat sebagai pintu komunikasi utama sembari memfasilitasi dialog antargenerasi yang inklusif sehingga kearifan tokoh adat dan inovasi pemuda saling melengkapi dalam program.",
        points: 5,
      },
      {
        key: "D",
        text: "Menampung usulan tokoh adat dan kelompok pemuda secara terpisah lalu memilih sendiri yang paling sesuai anggaran.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyerahkan sepenuhnya urusan pelibatan masyarakat kepada kepala desa setempat.",
        points: 3,
      },
    ]),
    explanation:
      "Kecerdasan sosial budaya tidak mempertentangkan tradisi dengan pembaruan, melainkan menjembatani tokoh adat dan generasi muda dalam dialog inklusif yang saling menguatkan.",
  },
  {
    code: "TKP-107",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di kantor Anda, seorang pegawai perempuan baru kembali bekerja setelah cuti melahirkan dan kesulitan mengatur jadwal rapat sore yang sering molor di luar jam kerja karena harus memerah ASI dan mengurus bayinya. Beberapa rekan menilai ia kurang berkomitmen. Sebagai ketua tim, sikap inklusif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menarik seluruh tugas strategis darinya agar ia cukup mengerjakan tugas administrasi ringan saja.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengatur disiplin jadwal rapat di dalam jam kerja efektif, menyediakan fleksibilitas akses ruang laktasi/kehadiran daring yang proporsional tanpa mengurangi peluang karier dan penilaian objektif berbasis kinerja.",
        points: 5,
      },
      {
        key: "C",
        text: "Tetap mengadakan rapat di luar jam kerja seperti biasa karena semua pegawai harus diperlakukan sama persis.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengizinkannya tidak ikut rapat sore asalkan seluruh tugasnya tetap selesai tepat waktu.",
        points: 4,
      },
      {
        key: "E",
        text: "Memintanya mengambil cuti di luar tanggungan negara hingga bayinya cukup besar.",
        points: 3,
      },
    ]),
    explanation:
      "Kepekaan sosial budaya mencakup kesetaraan gender dan lingkungan kerja ramah keluarga—menegakkan efisiensi jam kerja dan akses laktasi tanpa mendiskriminasi potensi karier pegawai perempuan.",
  },
  {
    code: "TKP-108",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Dalam misi kerja sama internasional di Indonesia yang dihadiri delegasi dari berbagai negara, seorang rekan kerja Anda melontarkan komentar stereotip negatif mengenai kebiasaan kerja delegasi negara tertentu saat jam istirahat di dekat peserta lain. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menimpali komentarnya dengan pengalaman pribadi yang menguatkan stereotip tersebut.",
        points: 1,
      },
      {
        key: "B",
        text: "Meluruskan secara halus dengan sudut pandang lintas budaya yang objektif, menjaga etika diplomasi tuan rumah, serta mengingatkan rekan secara pribadi agar menghindari generalisasi budaya di forum internasional.",
        points: 5,
      },
      {
        key: "C",
        text: "Segera menjauh dan berpura-pura tidak mengenal rekan kerja tersebut.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengalihkan topik pembicaraan ke agenda acara sesi berikutnya tanpa menegur rekan.",
        points: 4,
      },
      {
        key: "E",
        text: "Diam saja selama delegasi asing tidak mendengar secara langsung.",
        points: 3,
      },
    ]),
    explanation:
      "Kompetensi antarbudaya (intercultural competence) ASN di forum global mengharuskan penghormatan terhadap keragaman norma kerja antarbangsa dan menjaga marwah keramahtamahan Indonesia.",
  },
  {
    code: "TKP-109",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda mendapat tugas menyusun desain sosialisasi program pencegahan pernikahan usia anak di wilayah yang sebagian masyarakatnya masih memandang pernikahan dini sebagai tradisi turun-temurun untuk mengurangi beban ekonomi keluarga. Pendekatan sosial budaya yang paling efektif dan bermartabat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyebut tradisi setempat sebagai kebiasaan kolot dan mengancam sanksi hukum semata.",
        points: 1,
      },
      {
        key: "B",
        text: "Menggandeng tokoh agama, tokoh adat, dan tenaga kesehatan setempat untuk mengedukasi risiko kesehatan reproduksi serta menyandingkannya dengan akses beasiswa pendidikan dan pelatihan keterampilan ekonomi bagi remaja.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghindari membahas topik tersebut karena terlalu sensitif terhadap adat setempat.",
        points: 2,
      },
      {
        key: "D",
        text: "Membagikan pamflet isi undang-undang perkawinan di kantor kelurahan.",
        points: 3,
      },
      {
        key: "E",
        text: "Menggelar penyuluhan kesehatan di sekolah-sekolah menengah tanpa melibatkan orang tua dan tokoh adat.",
        points: 4,
      },
    ]),
    explanation:
      "Transformasi norma sosial yang menyentuh tradisi dan ekonomi membutuhkan pendekatan kultural-persuasif lewat tokoh berpengaruh sekaligus menyentuh akar ekonomi (beasiswa/keterampilan).",
  },
  {
    code: "TKP-110",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Menjelang hari raya keagamaan besar yang dirayakan oleh sebagian rekan kerja Anda, jadwal piket layanan publik yang harus tetap buka memerlukan pengaturan personel. Sebagai penyusun jadwal piket tim yang beragam keyakinannya, prinsip sosial budaya yang Anda terapkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengundi nama seluruh pegawai secara acak tanpa memandang siapa yang sedang merayakan hari raya.",
        points: 2,
      },
      {
        key: "B",
        text: "Menyusun jadwal piket secara adil dan bergilir lintas hari raya dengan memprioritaskan rekan yang tidak merayakan untuk mengisi piket secara sukarela/terencana, sehingga setiap pegawai dapat merayakan hari besar agamanya dengan tenang.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta pegawai yang paling junior saja yang selalu bertugas di setiap hari raya.",
        points: 1,
      },
      {
        key: "D",
        text: "Menyerahkan kepada masing-masing pegawai untuk mencari pengganti piket sendiri jika bentrok dengan hari rayanya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menawarkan piket hari raya kepada rekan yang tidak merayakan tanpa mencatat skema timbal balik pada hari raya lainnya.",
        points: 4,
      },
    ]),
    explanation:
      "Keadilan timbal balik lintas hari raya menumbuhkan solidaritas harmonis yang nyata di lingkungan kerja majemuk sekaligus menjamin layanan publik tetap berjalan.",
  },
  {
    code: "TKP-111",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di lingkungan tempat tinggal Anda yang majemuk, muncul perselisihan kecil antara warga lama dan penghuni perumahan baru mengenai akses jalan penghubung dan iuran keamanan lingkungan. Sebagai ASN yang tinggal di kawasan tersebut, peran sosial yang paling tepat Anda ambil adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membela kelompok tempat saya tinggal agar kepentingan warga kompleks saya menang.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengambil posisi netral dan aktif mendorong forum silaturahmi pengurus kedua pihak untuk menyepakati aturan akses dan kontribusi sosial bersama yang adil dan saling menguntungkan.",
        points: 5,
      },
      {
        key: "C",
        text: "Tidak ikut campur sama sekali agar tidak terlibat urusan warga.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyarankan salah satu pihak melapor langsung ke kantor kecamatan tanpa musyawarah dulu.",
        points: 3,
      },
      {
        key: "E",
        text: "Hadir dalam pertemuan warga dan menyetujui apa pun keputusan mayoritas.",
        points: 4,
      },
    ]),
    explanation:
      "ASN berperan sebagai perekat sosial di masyarakat dengan memfasilitasi dialog setara dan solusi bersama yang mengakhiri sekat 'warga lama vs pendatang'.",
  },
  {
    code: "TKP-112",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda diminta menjadi moderator diskusi publik yang dihadiri perwakilan komunitas lokal dengan tingkat pendidikan dan gaya komunikasi beragam—mulai dari akademisi hingga petani/nelayan setempat. Agar seluruh peserta merasa dihargai dan setara, sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memberikan porsi waktu berbicara jauh lebih banyak kepada akademisi karena argumentasinya lebih terstruktur.",
        points: 1,
      },
      {
        key: "B",
        text: "Menggunakan bahasa yang membumi, menerjemahkan istilah teknis agar dipahami semua pihak, memberikan kesempatan bicara yang adil, serta merangkum aspirasi petani/nelayan dengan bobot penghormatan yang sama.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta petani dan nelayan menuliskan pendapatnya di kertas saja agar tidak memakan waktu forum.",
        points: 2,
      },
      {
        key: "D",
        text: "Membagi waktu bicara sama persis per orang namun tetap membiarkan istilah akademis rumit tanpa penjelasan.",
        points: 4,
      },
      {
        key: "E",
        text: "Mempersilakan peserta yang paling cepat mengangkat tangan saja untuk mendominasi sesi tanya jawab.",
        points: 3,
      },
    ]),
    explanation:
      "Kesetaraan sosial budaya dalam forum publik menuntut moderator menjembatani kesenjangan bahasa/istilah agar suara masyarakat akar rumput terdengar setara dengan kalangan ahli.",
  },
];
