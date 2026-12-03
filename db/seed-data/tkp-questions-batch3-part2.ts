import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 3 (Tingkat Sulit / HOTS Lanjutan) — TKP Bagian 2 (TKP-113 s.d. TKP-135)
 * Adaptasi terhadap Perkembangan TIK Pembaruan 2026 (8),
 * Profesionalisme (8), Anti-Radikalisme (7)
 */
export const TKP_QUESTIONS_BATCH_3_PART_2: SeedQuestion[] = [
  // -------------------- ADAPTASI TIK 2026 (TKP-113 s.d. TKP-120) --------------------
  {
    code: "TKP-113",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda mulai menguji coba sistem penyaringan berkas bantuan usaha mikro berbasis kecerdasan buatan (AI scoring). Saat mengevaluasi hasil uji coba, Anda mendapati algoritma tersebut cenderung memberi skor rendah kepada pelaku usaha di desa pedalaman hanya karena mereka tidak memiliki riwayat transaksi perbankan digital. Sikap adaptif dan kritis Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menerima hasil skor AI sepenuhnya karena algoritma komputer pasti lebih objektif daripada manusia.",
        points: 1,
      },
      {
        key: "B",
        text: "Menghentikan penggunaan AI selamanya dan kembali ke pemeriksaan manual seluruh berkas.",
        points: 2,
      },
      {
        key: "C",
        text: "Melaporkan temuan bias algoritmik tersebut berbasis bukti data kepada tim pengembang dan pimpinan, serta mengusulkan penambahan variabel inklusif dan verifikasi manusia (human oversight) sebelum diterapkan penuh.",
        points: 5,
      },
      {
        key: "D",
        text: "Mengubah skor beberapa pemohon desa secara manual diam-diam tanpa melaporkan bias sistem.",
        points: 3,
      },
      {
        key: "E",
        text: "Memberikan catatan singkat pada laporan uji coba bahwa hasil AI di wilayah pedalaman tampak kurang merata.",
        points: 4,
      },
    ]),
    explanation:
      "Adaptasi TIK tingkat tinggi (2026) mencakup etika dan audit bias AI: memanfaatkan efisiensi teknologi sembari memastikan keadilan algoritmik dan pengawasan manusia agar kelompok rentan tidak tersingkir.",
  },
  {
    code: "TKP-114",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Komputer kantor Anda tiba-tiba menampilkan peringatan mencurigakan bahwa beberapa file kerja berubah ekstensinya dan muncul pesan permintaan tebusan (indikasi awal ransomware). Komputer tersebut terhubung ke jaringan lokal (LAN) kantor. Langkah darurat keamanan siber pertama yang paling tepat Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mematikan paksa, lalu memindahkan seluruh file penting ke flashdisk pribadi untuk dicoba dibuka di komputer rekan sebelah.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera memutuskan koneksi jaringan (cabut kabel LAN / matikan Wi-Fi) agar tidak menyebar ke server kantor, tidak membayar tebusan atau menghapus bukti, dan langsung menghubungi tim CSIRT/IT keamanan siber.",
        points: 5,
      },
      {
        key: "C",
        text: "Mencoba mengunduh aplikasi pembersih virus gratis dari internet langsung pada komputer yang terinfeksi.",
        points: 2,
      },
      {
        key: "D",
        text: "Membiarkan komputer tetap terhubung jaringan lalu mengirim pesan ke grup kantor menanyakan apa yang harus dilakukan.",
        points: 3,
      },
      {
        key: "E",
        text: "Langsung menghubungi tim IT sementara kabel jaringan kantor masih tetap terpasang di komputer.",
        points: 4,
      },
    ]),
    explanation:
      "Protokol respons insiden ransomware mengutamakan isolasi jaringan segera (containment) guna mencegah penyebaran lateral ke server instansi, menjaga bukti forensik, dan melapor cepat ke tim CSIRT/IT.",
  },
  {
    code: "TKP-115",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Dua aplikasi layanan di instansi Anda tidak saling terintegrasi sehingga warga harus mengunggah KTP, KK, dan mengisi biodata yang sama berulang kali di dua portal berbeda. Sebagai analis sistem/layanan, usulan transformasi TIK paling tepat sesuai arsitektur SPBE adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membuat aplikasi ketiga yang baru sama sekali untuk menggabungkan pengumuman keduanya tanpa integrasi data.",
        points: 2,
      },
      {
        key: "B",
        text: "Mendorong integrasi pertukaran data melalui API terstandar dan Single Sign-On (prinsip once-only: warga cukup mengisi data sekali) dengan tata kelola keamanan dan persetujuan pemilik data.",
        points: 5,
      },
      {
        key: "C",
        text: "Membiarkan saja karena setiap aplikasi dikembangkan oleh vendor dan bidang yang berbeda.",
        points: 1,
      },
      {
        key: "D",
        text: "Menugaskan staf administrasi menyalin manual data warga dari aplikasi pertama ke aplikasi kedua setiap sore.",
        points: 3,
      },
      {
        key: "E",
        text: "Menambahkan tautan pintasan dari portal pertama menuju portal kedua agar warga lebih mudah berpindah halaman.",
        points: 4,
      },
    ]),
    explanation:
      "Arsitektur SPBE dan prinsip interoperabilitas (once-only principle) menghilangkan duplikasi input warga melalui integrasi API dan SSO yang aman, bukan menambah silo aplikasi baru.",
  },
  {
    code: "TKP-116",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Atasan Anda meminta Anda membuat materi presentasi visual interaktif dari kumpulan data anggaran 5 tahun terakhir dalam waktu singkat menggunakan perangkat lunak analitik baru yang belum dikuasai unit Anda. Sikap adaptif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak memakai perangkat lunak baru dan membuat tabel angka statis biasa saja seperti tahun-tahun lalu.",
        points: 2,
      },
      {
        key: "B",
        text: "Segera mempelajari fitur inti visualisasi perangkat lunak baru tersebut secara efektif, memverifikasi keakuratan setiap angka terhadap sumber data resmi, menyajikannya dalam dasbor yang jernih, serta mendokumentasikan templatnya bagi tim.",
        points: 5,
      },
      {
        key: "C",
        text: "Membayar jasa pihak luar secara pribadi dan menyerahkan data internal kantor kepada mereka agar cepat jadi.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta penundaan jadwal paparan pimpinan sampai bagian SDM mengadakan pelatihan resmi.",
        points: 3,
      },
      {
        key: "E",
        text: "Mempelajari fitur dasar seperlunya dan menyajikan grafik seadanya tanpa mendokumentasikan templat bagi tim.",
        points: 4,
      },
    ]),
    explanation:
      "Kombinasi kelincahan belajar (learning agility), akurasi validasi data, keamanan informasi (tidak membocorkan data ke pihak luar), dan standardisasi templat bagi tim mencerminkan penguasaan TIK unggul.",
  },
  {
    code: "TKP-117",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Beredar rekaman suara (voice cloning AI) yang meniru persis suara pimpinan instansi Anda dan beredar di grup pegawai, berisi instruksi agar seluruh bendahara segera mentransfer dana operasional ke rekening baru hari ini juga. Anda kebetulan berada di tim keuangan. Tindakan paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Segera memproses transfer sebagian dana karena suaranya sangat mirip suara pimpinan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menahan seluruh proses transfer, melakukan verifikasi silang langsung melalui kanal resmi/tatap muka serta dokumen disposisi ber-TTE sah sesuai prosedur keuangan, lalu memperingatkan tim mengenai modus penipuan deepfake suara.",
        points: 5,
      },
      {
        key: "C",
        text: "Membalas di grup menanyakan apakah benar itu suara pimpinan tanpa mengonfirmasi lewat jalur resmi.",
        points: 3,
      },
      {
        key: "D",
        text: "Mengabaikan pesan suara tersebut tanpa memberi tahu rekan bendahara lainnya.",
        points: 4,
      },
      {
        key: "E",
        text: "Meneruskan rekaman suara tersebut ke grup instansi lain untuk menanyakan pendapat mereka.",
        points: 2,
      },
    ]),
    explanation:
      "Literasi ancaman AI 2026 (deepfake/voice cloning) menuntut disiplin verifikasi out-of-band, kepatuhan pada otorisasi dokumen resmi (TTE/SOP keuangan), dan peringatan dini agar rekan lain tidak tertipu.",
  },
  {
    code: "TKP-118",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda membuka dataset publik di portal data terbuka (open data) agar dapat dimanfaatkan peneliti dan masyarakat. Sebelum memublikasikan dataset layanan kesehatan daerah tersebut, langkah tata kelola data digital paling krusial yang wajib Anda pastikan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengunggah langsung seluruh tabel mentah dari database produksi agar data paling lengkap.",
        points: 1,
      },
      {
        key: "B",
        text: "Melakukan pembersihan dan de-identifikasi/anonimisasi ketat agar tidak ada informasi identitas pribadi warga yang dapat dilacak balik, melengkapi kamus metadata, dan memformatnya dalam standar terbuka terbaca mesin.",
        points: 5,
      },
      {
        key: "C",
        text: "Hanya menghapus kolom nama warga tetapi membiarkan kolom NIK dan alamat rumah tetap tampil.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengunggahnya dalam bentuk gambar tangkapan layar agar tidak bisa diubah-ubah orang lain.",
        points: 3,
      },
      {
        key: "E",
        text: "Menghapus seluruh kolom identitas pribadi lalu mengunggah file Excel tanpa dokumentasi metadata.",
        points: 4,
      },
    ]),
    explanation:
      "Open data yang bertanggung jawab menyeimbangkan keterbukaan informasi (machine-readable + metadata) dengan pelindungan privasi ketat (anonimisasi anti re-identifikasi).",
  },
  {
    code: "TKP-119",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Tim Anda menggunakan alat manajemen tugas digital bersama, namun setelah dua bulan pemakaian justru menjadi kacau karena setiap anggota menamai file dan memperbarui status secara berbeda-beda sehingga dokumen versi terbaru sering tertukar. Langkah perbaikan paling efektif adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Kembali mengirim semua file lewat lampiran pesan singkat saja karena alat kolaborasi dianggap ribet.",
        points: 1,
      },
      {
        key: "B",
        text: "Menginisiasi kesepakatan tata kelola kolaborasi digital tim (konvensi penamaan file, kontrol versi, struktur folder, dan aturan pembaruan status) lalu menata ulang ruang kerja bersama secara rapi.",
        points: 5,
      },
      {
        key: "C",
        text: "Membuat folder pribadi terpisah untuk pekerjaan saya sendiri agar tidak tertukar dengan rekan lain.",
        points: 3,
      },
      {
        key: "D",
        text: "Mengusulkan membeli langganan aplikasi manajemen proyek lain yang lebih mahal.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengingatkan rekan kerja di grup agar lebih rapi menamai dokumen masing-masing.",
        points: 4,
      },
    ]),
    explanation:
      "Keberhasilan adopsi TIK bukan hanya soal perangkat lunaknya, melainkan disiplin tata kelola digital (digital governance: penamaan, versi, alur) yang disepakati seluruh tim.",
  },
  {
    code: "TKP-120",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda mengelola akun media sosial dan situs web resmi dinas. Saat mengunggah infografis layanan baru, Anda menyadari bahwa kontras warna teksnya rendah dan tidak memiliki teks alternatif (alt-text) sehingga warga dengan gangguan penglihatan (low vision / pengguna pembaca layar) kesulitan membacanya. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap memublikasikannya karena desainnya sudah dinilai estetik oleh mayoritas warganet.",
        points: 1,
      },
      {
        key: "B",
        text: "Memperbaiki kontras tipografi sesuai standar aksesibilitas digital, melengkapi alt-text/takarir deskriptif pada gambar dan video, serta menjadikan daftar cek aksesibilitas sebagai standar publikasi digital dinas.",
        points: 5,
      },
      {
        key: "C",
        text: "Menambahkan nomor telepon kantor di bagian bawah gambar tanpa memperbaiki keterbacaannya.",
        points: 3,
      },
      {
        key: "D",
        text: "Hanya menuliskan ulang sebagian teks di kolom keterangan tanpa memperbaiki kontras gambar.",
        points: 4,
      },
      {
        key: "E",
        text: "Menghapus infografis dan hanya mengunggah tautan dokumen PDF biasa.",
        points: 2,
      },
    ]),
    explanation:
      "Aksesibilitas digital (kontras ramah baca, alt-text, takarir) adalah wujud transformasi TIK inklusif agar informasi publik negara dapat diakses seluruh warga termasuk penyandang disabilitas.",
  },

  // -------------------- PROFESIONALISME (TKP-121 s.d. TKP-128) --------------------
  {
    code: "TKP-121",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Atasan Anda meminta Anda menandatangani daftar hadir rapat fiktif yang tidak pernah diselenggarakan agar pertanggungjawaban belanja konsumsi kegiatan triwulan ini dapat segera dicairkan dan serapan anggaran unit tidak dinilai rendah. Sikap profesional dan berintegritas Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menandatanganinya demi menjaga loyalitas kepada atasan langsung dan reputasi serapan unit.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara tegas namun santun dengan menjelaskan risiko pelanggaran hukum keuangan negara atas dokumen fiktif, serta mengusulkan pelaksanaan rapat evaluasi riil yang bermanfaat atau mengembalikan sisa anggaran sesuai aturan.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak dengan nada emosional di hadapan seluruh staf ruangan agar atasan merasa malu.",
        points: 2,
      },
      {
        key: "D",
        text: "Berpura-pura lupa menandatangani hingga batas waktu pencairan berlalu dengan sendirinya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menolak menandatangani secara sopan tanpa memberikan usulan perbaikan penggunaan anggaran yang sah.",
        points: 4,
      },
    ]),
    explanation:
      "Loyalitas ASN adalah loyalitas pada negara, hukum, dan organisasi—bukan kepatuhan pada instruksi melanggar hukum. Penolakan santun disertai solusi legal mencerminkan profesionalisme tertinggi.",
  },
  {
    code: "TKP-122",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda sedang menangani tiga proyek berprioritas tinggi sekaligus ketika tiba-tiba satu anggota tim utama harus dirawat di rumah sakit selama dua minggu. Jika seluruh beban langsung diambil sendiri, mutu pekerjaan berisiko turun dan tenggat terancam molor. Langkah manajemen kerja paling profesional adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengerjakan seluruh beban sendirian sampai larut malam tanpa memberi tahu atasan agar terlihat tangguh.",
        points: 3,
      },
      {
        key: "B",
        text: "Segera memetakan ulang rincian tugas kritis vs non-kritis, mengomunikasikan kondisi riil kepada atasan disertai opsi redistribusi beban atau penyesuaian jadwal terukur agar standar mutu dan tenggat prioritas utama tetap terjaga.",
        points: 5,
      },
      {
        key: "C",
        text: "Menunda seluruh proyek hingga rekan yang sakit kembali masuk kantor.",
        points: 1,
      },
      {
        key: "D",
        text: "Menurunkan standar ketelitian pemeriksaan agar semua berkas tetap selesai tepat waktu.",
        points: 2,
      },
      {
        key: "E",
        text: "Melaporkan kepada atasan bahwa tim kekurangan personel lalu menunggu instruksi sepenuhnya dari atasan.",
        points: 4,
      },
    ]),
    explanation:
      "Profesionalisme dalam manajemen risiko menuntut eskalasi dini yang dilengkapi pemetaan prioritas dan opsi solusi konkret—bukan sekadar melapor masalah atau mengorbankan mutu secara diam-diam.",
  },
  {
    code: "TKP-123",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Setelah bekerja keras selama enam bulan merancang sebuah program unggulan, nama Anda tidak dicantumkan dalam daftar penerima penghargaan inovasi tingkat instansi karena kekeliruan administratif pengusulan oleh bagian tata usaha. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menghentikan dukungan operasional terhadap program tersebut sebagai bentuk protes.",
        points: 1,
      },
      {
        key: "B",
        text: "Tetap menjaga kualitas pelaksanaan program untuk masyarakat, mengklarifikasi kekeliruan administratif secara santun dan berbasis bukti dokumentasi melalui jalur resmi, serta menerima proses koreksinya dengan dewasa.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengeluhkan ketidakadilan tersebut secara terbuka di media sosial pribadi agar banyak yang bersimpati.",
        points: 2,
      },
      {
        key: "D",
        text: "Memilih diam memendam kekecewaan dan menurunkan semangat kerja pada proyek berikutnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Tetap bekerja seperti biasa tanpa pernah mengklarifikasi kekeliruan data administratif tersebut.",
        points: 4,
      },
    ]),
    explanation:
      "Kedewasaan profesional menggabungkan dedikasi kerja yang tak tergoyahkan pada layanan publik dengan keberanian mengklarifikasi hak/catatan kinerja secara elegan lewat jalur resmi.",
  },
  {
    code: "TKP-124",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda menerima penawaran proyek sampingan berbayar dari perusahaan konsultan swasta di luar jam kerja untuk menganalisis dokumen tender di sektor yang kebetulan menjadi objek regulasi dan pengawasan unit kerja Anda. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menerimanya karena dikerjakan pada malam hari dan akhir pekan di luar jam dinas.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak tegas tawaran tersebut karena menimbulkan konflik kepentingan nyata dengan tugas pengawasan unit kerja saya serta melanggar etika dan peraturan disiplin ASN.",
        points: 5,
      },
      {
        key: "C",
        text: "Menerima proyek tersebut tetapi menggunakan nama anggota keluarga pada kontrak kerjanya.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta izin lisan kepada rekan kerja senior apakah boleh mengambil proyek tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Menolak halus dengan alasan jadwal pribadi sedang padat tanpa menegaskan prinsip konflik kepentingan.",
        points: 4,
      },
    ]),
    explanation:
      "Konflik kepentingan tetap dilarang meski dilakukan di luar jam kerja. Penolakan tegas berlandaskan kode etik dan regulasi disiplin ASN menjaga marwah independensi birokrasi.",
  },
  {
    code: "TKP-125",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Dalam sebuah rapat evaluasi, atasan Anda tanpa sengaja menyampaikan data capaian yang keliru cukup jauh di hadapan pejabat lintas instansi, padahal Anda sebagai penyusun data memegang angka validnya. Jika dibiarkan, keputusan alokasi anggaran bisa meleset. Cara profesional mengoreksi situasi tersebut adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkan kesalahan tersebut sampai rapat selesai agar atasan tidak merasa malu.",
        points: 2,
      },
      {
        key: "B",
        text: "Langsung memotong pembicaraan atasan dengan nada keras dan mengatakan data yang dibacakan salah besar.",
        points: 1,
      },
      {
        key: "C",
        text: "Menyampaikan pembaruan angka yang akurat secara santun pada jeda yang tepat (atau menyerahkan catatan pembaruan singkat kepada atasan terlebih dahulu) dengan kalimat konstruktif seperti 'izin melengkapi data mutakhir per hari ini' sehingga keputusan tetap akurat dan wibawa pimpinan terjaga.",
        points: 5,
      },
      {
        key: "D",
        text: "Baru mengirimkan angka yang benar melalui email ke seluruh peserta setelah rapat selesai dan keputusan telanjur diketok.",
        points: 4,
      },
      {
        key: "E",
        text: "Berbisik kepada rekan sebelah tentang kesalahan data tersebut tanpa menyampaikannya ke pimpinan.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme birokrasi memadukan ketepatan data untuk keputusan publik yang benar dengan etika komunikasi yang menjaga marwah dan keharmonisan tim.",
  },
  {
    code: "TKP-126",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Pekerjaan rutin di unit Anda berjalan stabil, namun Anda menyadari metode pencatatan yang dipakai sejak lima tahun lalu membuat waktu pelayanan 30% lebih lama dibanding instansi serupa di kota lain yang telah menerapkan pembaruan proses bisnis. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mempertahankan metode lama karena tidak ada komplain resmi dari pimpinan.",
        points: 2,
      },
      {
        key: "B",
        text: "Melakukan studi banding praktik baik, menyusun kajian perbandingan efisiensi yang terukur, dan mengajukan usulan penyederhanaan proses bisnis beserta uji coba terarah kepada pimpinan.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung mengubah alur kerja sendiri tanpa persetujuan maupun penyelarasan SOP unit.",
        points: 1,
      },
      {
        key: "D",
        text: "Menceritakan keunggulan instansi kota lain tersebut saat obrolan santai bersama rekan kerja.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyampaikan ide secara lisan kepada atasan bahwa sistem kerja sebaiknya diperbarui seperti kota lain.",
        points: 4,
      },
    ]),
    explanation:
      "ASN profesional bersikap proaktif melakukan perbaikan berkelanjutan berbasis kajian data dan uji coba terukur sesuai tata kelola SOP, bukan sekadar wacana lisan atau bertindak sepihak.",
  },
  {
    code: "TKP-127",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda dipercaya memegang data hasil evaluasi kinerja pegawai seluruh unit yang bersifat rahasia. Seorang rekan kerja senior yang sangat Anda hormati menanyakan bocoran nilai evaluasi dirinya dan nilai rekan pesaingnya menjelang seleksi promosi jabatan. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memberi tahu nilainya saja tetapi tidak memberi tahu nilai pesaingnya agar merasa netral.",
        points: 2,
      },
      {
        key: "B",
        text: "Menolak secara santun dan tegas untuk membocorkan data rahasia kepada siapa pun, serta menjelaskan bahwa hasil evaluasi hanya akan disampaikan melalui mekanisme dan jadwal resmi kepegawaian.",
        points: 5,
      },
      {
        key: "C",
        text: "Memberikan gambaran umum saja apakah nilainya lebih tinggi atau lebih rendah dari pesaingnya.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengatakan saya belum melihat datanya padahal file tersebut ada di komputer saya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menolak permintaan tersebut singkat tanpa menjelaskan mekanisme resmi penyampaian hasil.",
        points: 4,
      },
    ]),
    explanation:
      "Menjaga kerahasiaan data kepegawaian secara mutlak tanpa pilih kasih dan mengomunikasikan batas etika secara santun mencerminkan akuntabilitas profesional.",
  },
  {
    code: "TKP-128",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda baru menyelesaikan tugas besar lebih cepat dua hari dari tenggat waktu yang ditetapkan, sementara Anda melihat satu rekan di tim Anda sedang sangat kewalahan menyelesaikan bagian laporannya karena kerumitan verifikasi data. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menggunakan dua hari sisa untuk bersantai penuh karena kewajiban pribadi saya sudah selesai.",
        points: 2,
      },
      {
        key: "B",
        text: "Memastikan kualitas hasil kerja saya sendiri sudah terperiksa tuntas, lalu menawarkan bantuan kolaboratif sesuai kapasitas kepada rekan tersebut agar target keseluruhan tim tercapai tepat waktu dengan mutu terbaik.",
        points: 5,
      },
      {
        key: "C",
        text: "Segera melaporkan kepada atasan bahwa rekan tersebut bekerja terlalu lamban dibanding saya.",
        points: 1,
      },
      {
        key: "D",
        text: "Menawarkan bantuan hanya apabila atasan langsung memerintahkan saya membantu.",
        points: 3,
      },
      {
        key: "E",
        text: "Langsung memeriksa ulang pekerjaan saya sendiri berkali-kali lalu menyiapkan rencana tugas minggu depan.",
        points: 4,
      },
    ]),
    explanation:
      "Orientasi keberhasilan kolektif tim setelah memastikan tanggung jawab pribadi tuntas dan bermutu merupakan ciri profesionalisme kolaboratif ASN BerAKHLAK.",
  },

  // -------------------- ANTI-RADIKALISME (TKP-129 s.d. TKP-135) --------------------
  {
    code: "TKP-129",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Seorang rekan kerja yang dikenal pintar dan rajin mulai menunjukkan perubahan perilaku mencolok: ia menolak berjabat tangan/berkomunikasi kerja dengan rekan berbeda keyakinan, menyebut rekan lain yang mengikuti kegiatan budaya nasional sebagai 'sesat', dan mengajak pegawai baru menjauhi kegiatan resmi instansi. Sebagai bagian dari tim yang peduli, langkah paling bijak dan bertanggung jawab adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena yang terpenting target pekerjaan administratifnya masih tercapai.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengajak dialog personal secara empatik untuk meluruskan dampak sikapnya pada pelayanan dan persatuan tim, sekaligus melaporkan indikasi eksklusivisme intoleran tersebut secara objektif kepada atasan/unit pembinaan SDM agar dilakukan pembinaan wawasan kebangsaan terarah.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengucilkannya dari seluruh kegiatan kantor dan menyebarkan label 'radikal' ke seluruh lantai.",
        points: 2,
      },
      {
        key: "D",
        text: "Hanya mengingatkan pegawai baru agar tidak meniru sikap rekan tersebut tanpa membina yang bersangkutan.",
        points: 4,
      },
      {
        key: "E",
        text: "Berdebat panjang soal dalil keyakinan dengannya di ruang kerja hingga menimbulkan kegaduhan.",
        points: 3,
      },
    ]),
    explanation:
      "Penanganan gejala intoleransi/eksklusivisme di birokrasi memadukan pendekatan personal empatik dan eskalasi objektif ke pembinaan SDM resmi—menghindari pembiaran sekaligus menghindari persekusi/pelabelan liar.",
  },
  {
    code: "TKP-130",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda diminta meninjau daftar buku koleksi baru untuk pojok baca publik di kantor pelayanan. Salah satu buku sumbangan dari pihak luar sampulnya tampak seperti buku motivasi umum, namun setelah dibaca sebagian isinya memuat ajakan menentang kedaulatan NKRI dan membenarkan kekerasan terhadap kelompok berbeda. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap memajangnya di rak atas dasar menghargai kebebasan informasi dan niat baik penyumbang.",
        points: 1,
      },
      {
        key: "B",
        text: "Menarik buku tersebut dari koleksi publik, mendokumentasikan temuan bagian bermuatan ekstremisme kekerasan secara objektif, dan melaporkannya kepada pimpinan/unit terkait sesuai prosedur pengawasan konten.",
        points: 5,
      },
      {
        key: "C",
        text: "Membuang buku tersebut ke tempat sampah diam-diam tanpa mencatat atau melapor kepada pimpinan.",
        points: 4,
      },
      {
        key: "D",
        text: "Memfotokopi bagian ekstrem tersebut untuk dibagikan di grup obrolan sebagai bahan perbincangan.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengembalikan buku tersebut kepada penyumbang tanpa mengecek apakah ada buku sumbangan lainnya yang bermasalah.",
        points: 3,
      },
    ]),
    explanation:
      "Ruang publik negara wajib steril dari materi propaganda ekstremisme kekerasan. Penarikan segera, dokumentasi objektif, dan pelaporan berjenjang menutup celah penyebaran lanjutan.",
  },
  {
    code: "TKP-131",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di sebuah forum diskusi daring alumni kampus, seorang peserta mengunggah narasi bahwa kemiskinan dan korupsi di Indonesia hanya bisa diselesaikan dengan meruntuhkan sistem konstitusi negara saat ini melalui gerakan revolusi bersenjata. Respons konstruktif dan berintegritas kebangsaan yang paling tepat Anda sampaikan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membalas dengan ancaman fisik agar ia menghapus unggahannya.",
        points: 1,
      },
      {
        key: "B",
        text: "Menanggapi dengan argumen jernih bahwa pemberantasan korupsi dan kemiskinan harus ditempuh melalui reformasi konstitusional, penegakan hukum, dan partisipasi demokratis damai—bukan kekerasan yang menghancurkan bangsa—serta melaporkan seruan kekerasan kepada admin/kanal resmi.",
        points: 5,
      },
      {
        key: "C",
        text: "Menganggapnya sekadar pelampiasan emosi wajar dan tidak perlu ditanggapi sama sekali.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyetujui sebagian gagasan meruntuhkan konstitusi asalkan tidak memakai senjata.",
        points: 2,
      },
      {
        key: "E",
        text: "Langsung melaporkan unggahan ke admin grup tanpa memberikan perspektif moderat kepada anggota forum lain.",
        points: 4,
      },
    ]),
    explanation:
      "Kontra-narasi moderat yang mengakui problem riil (korupsi/kemiskinan) sambil menegaskan jalur solusi konstitusional-damai sekaligus melaporkan ajakan kekerasan sangat efektif mematahkan logika radikalisme.",
  },
  {
    code: "TKP-132",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Sebuah keluarga mantan narapidana terorisme yang telah menyelesaikan program deradikalisasi resmi pemerintah (BNPT) dan berikrar setia kepada NKRI pindah tinggal di lingkungan kelurahan tempat Anda bertugas. Sebagian warga menolak kehadiran mereka dan menuntut kelurahan mengusir keluarga tersebut. Sebagai ASN pelayanan kelurahan, langkah terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memenuhi tuntutan pengusiran warga agar tidak terjadi kegaduhan di kelurahan.",
        points: 1,
      },
      {
        key: "B",
        text: "Berkoordinasi dengan BNPT/aparat keamanan dan tokoh masyarakat untuk mengedukasi warga mengenai program reintegrasi sosial yang terawasi, menjamin hak layanan administrasi dasar keluarga tersebut secara adil, dan menjaga kondusivitas lingkungan.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak menerbitkan surat domisili bagi anak-anak mereka sampai seluruh warga setuju.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta keluarga tersebut merahasiakan identitasnya dan tidak perlu melapor ke RT/RW.",
        points: 3,
      },
      {
        key: "E",
        text: "Menjelaskan singkat kepada warga bahwa mereka sudah bebas secara hukum tanpa memfasilitasi dialog dan koordinasi pendampingan.",
        points: 4,
      },
    ]),
    explanation:
      "Keberhasilan deradikalisasi sangat bergantung pada reintegrasi sosial yang terkoordinasi: pengucilan justru memicu residivisme, sedangkan dialog berbasis pendampingan resmi menjaga keamanan sekaligus kemanusiaan.",
  },
  {
    code: "TKP-133",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda menjadi panitia penyelenggara seminar kebangsaan di instansi pemerintah. Dua hari sebelum acara, panitia menerima informasi terverifikasi bahwa salah satu calon narasumber tamu memiliki rekam jejak digital aktif menyebarkan ujaran kebencian SARA dan merendahkan dasar negara Pancasila. Langkah tegas dan profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap menghadirkan narasumber tersebut karena undangan dan spanduk acara sudah terlanjur dicetak.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera memverifikasi bukti rekam jejak tersebut bersama pimpinan panitia, mengganti narasumber dengan tokoh yang kredibel dan berwawasan kebangsaan inklusif, serta menerapkan prosedur skrining rekam jejak (background check) untuk agenda mendatang.",
        points: 5,
      },
      {
        key: "C",
        text: "Tetap menghadirkannya dengan syarat ia berjanji tidak membahas isu SARA saat presentasi.",
        points: 2,
      },
      {
        key: "D",
        text: "Membatalkan seluruh acara seminar secara mendadak tanpa mencari narasumber pengganti.",
        points: 3,
      },
      {
        key: "E",
        text: "Langsung mengganti narasumber tersebut saat itu juga tanpa mengevaluasi standar seleksi narasumber panitia.",
        points: 4,
      },
    ]),
    explanation:
      "Pencegahan infiltrasi paham intoleran di panggung resmi negara memerlukan ketegasan verifikasi, penggantian narasumber yang tepat, serta perbaikan SOP skrining panitia.",
  },
  {
    code: "TKP-134",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di media sosial, Anda menemukan unggahan rekan sekantor yang menyukai (like) dan membagikan ulang meme yang melecehkan kelompok agama lain menggunakan akun pribadinya, padahal di profil akun tersebut ia mencantumkan foto berseragam dinas dan nama instansi tempat bekerja. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena setiap pegawai bebas berekspresi di akun media sosial pribadi.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengingatkannya secara pribadi dan santun tentang kode etik bermedia sosial ASN serta dampak konten intoleran bagi persatuan dan citra instansi, lalu melapor melalui jalur pembinaan internal apabila ia tetap menolak menghapus dan mengulanginya.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengomentari unggahannya secara terbuka dengan kata-kata menyudutkan agar viral.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta dia menghapus foto berseragam dinas saja supaya bisa bebas mengunggah konten tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Menegurnya secara pribadi sekali saja tanpa peduli apakah unggahan tersebut dihapus atau tidak.",
        points: 4,
      },
    ]),
    explanation:
      "Etika ASN sebagai perekat bangsa melekat baik di dunia nyata maupun ruang digital. Teguran persuasif personal disertai tindak lanjut pembinaan resmi bila diabaikan adalah langkah proporsional dan bertanggung jawab.",
  },
  {
    code: "TKP-135",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Dalam merancang kurikulum pembekalan pegawai baru (Latsar CPNS) di instansi Anda, bagaimana strategi paling tepat menanamkan daya tangkal anti-radikalisme agar benar-benar terinternalisasi dalam praktik kerja sehari-hari?",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Cukup mewajibkan peserta menandatangani surat pernyataan anti-radikalisme di atas meterai.",
        points: 2,
      },
      {
        key: "B",
        text: "Memadukan studi kasus dilema pelayanan inklusif, simulasi deteksi dini hoaks/propaganda ekstrem digital, kolaborasi proyek lapangan lintas latar budaya, serta evaluasi perilaku kerja secara berkelanjutan.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghilangkan materi anti-radikalisme karena dianggap sudah diajarkan sejak sekolah dasar.",
        points: 1,
      },
      {
        key: "D",
        text: "Memberikan ujian pilihan ganda hafalan definisi radikalisme pada hari terakhir pelatihan.",
        points: 3,
      },
      {
        key: "E",
        text: "Menghadirkan satu sesi ceramah pakar wawasan kebangsaan selama dua jam di awal pelatihan.",
        points: 4,
      },
    ]),
    explanation:
      "Internalisasi nilai anti-radikalisme paling efektif melalui pembelajaran kontekstual berbasis pengalaman nyata (studi kasus, literasi digital, kerja kolaboratif lintas budaya, dan evaluasi perilaku berkelanjutan).",
  },
];
