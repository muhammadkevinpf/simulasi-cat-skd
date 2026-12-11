import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 4 (HOTS + Lanjutan) — TKP Bagian 1 (TKP-136 s.d. TKP-157)
 * Fokus: Dilema pelayanan kompleks, kolaborasi multipihak berisiko tinggi,
 * dan mediasi sosial budaya mendalam.
 * Pelayanan Publik (8), Jejaring Kerja (7), Sosial Budaya (7)
 */
export const TKP_QUESTIONS_BATCH_4_PART_1: SeedQuestion[] = [
  // -------------------- PELAYANAN PUBLIK (TKP-136 s.d. TKP-143) --------------------
  {
    code: "TKP-136",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Sebuah kebijakan baru mewajibkan pengurusan dokumen kependudukan tertentu dilakukan melalui aplikasi identitas digital. Saat hari pertama penerapan, seorang pekerja migran yang baru pulang dari luar negeri datang membawa ponsel lama yang tidak mendukung sistem operasi aplikasi tersebut, sementara tiket keberangkatan kerjanya kembali berjarak dua hari lagi. Sikap pelayanan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolaknya dengan sopan dan memintanya membeli ponsel baru terlebih dahulu agar dapat menginstal aplikasi.",
        points: 1,
      },
      {
        key: "B",
        text: "Memproses dokumennya melalui jalur layanan alternatif resmi/manual di loket sesuai prosedur transisi inklusif agar hak kerjanya tidak terhambat, sekaligus mencatat keterbatasan kompatibilitas perangkat sebagai bahan evaluasi pengembangan aplikasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminjamkan ponsel pribadi saya untuk mendaftarkan akun identitas digital miliknya.",
        points: 2,
      },
      {
        key: "D",
        text: "Memintanya datang kembali bersama anggota keluarga yang memiliki ponsel lebih baru agar bisa menumpang akun.",
        points: 3,
      },
      {
        key: "E",
        text: "Memproses melalui jalur layanan alternatif resmi saat itu saja tanpa meneruskan temuan kendala kompatibilitas ke tim pengembang.",
        points: 4,
      },
    ]),
    explanation:
      "Layanan publik inklusif tidak boleh menghukum warga atas kesenjangan perangkat sekaligus tetap menjaga keamanan akun pribadi (tidak meminjamkan ponsel pribadi). Menyelesaikan lewat prosedur transisi resmi dan melaporkan masukan kompatibilitas adalah solusi terbaik.",
  },
  {
    code: "TKP-137",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda mengetahui bahwa informasi syarat perizinan di situs web resmi instansi Anda belum diperbarui setelah terbitnya peraturan menteri terbaru minggu lalu, sehingga beberapa pemohon yang sudah mengacu ke situs web terpaksa ditolak berkasnya saat tiba di loket. Tindakan paling bertanggung jawab yang Anda ambil adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap menolak berkas mereka dan menjelaskan bahwa pembaruan situs web adalah tanggung jawab bidang humas.",
        points: 1,
      },
      {
        key: "B",
        text: "Meminta maaf atas keterlambatan pembaruan informasi, membantu pemohon melengkapi kekurangan dengan fasilitas pendampingan cepat/prioritas verifikasi ulang tanpa mengantre dari awal, dan segera berkoordinasi dengan pengelola situs web agar konten diperbarui hari itu juga.",
        points: 5,
      },
      {
        key: "C",
        text: "Meloloskan saja berkas yang tidak memenuhi aturan baru agar warga tidak marah.",
        points: 2,
      },
      {
        key: "D",
        text: "Menempelkan kertas pengumuman syarat terbaru di kaca loket tanpa menghubungi pengelola situs web.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengirimkan email ke tim humas agar situs web diperbarui, lalu meminta warga melengkapi berkas dan mengantre kembali besok.",
        points: 4,
      },
    ]),
    explanation:
      "Ketika ketidaksinkronan informasi bersumber dari internal instansi, petugas harus tetap patuh pada regulasi terbaru sambil meminimalkan beban warga (pendampingan cepat) dan langsung menutup akar masalah di situs web.",
  },
  {
    code: "TKP-138",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Dalam rapat evaluasi, ditemukan bahwa warga dari tiga desa pesisir terluar hampir tidak pernah memanfaatkan layanan kesehatan gratis di puskesmas kecamatan karena biaya perahu penyeberangan cukup mahal bagi mereka. Sebagai perencana pelayanan publik daerah, langkah strategis paling berdampak yang Anda usulkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memasang lebih banyak spanduk pengumuman bahwa layanan puskesmas di kota kecamatan sudah gratis.",
        points: 2,
      },
      {
        key: "B",
        text: "Merancang layanan puskesmas keliling perairan (jemput bola terjadwal) yang dipadukan dengan penguatan pustu/kader kesehatan desa serta telemedisin dasar sesuai kebutuhan wilayah pesisir.",
        points: 5,
      },
      {
        key: "C",
        text: "Menganggap wajar karena keterbatasan geografis berada di luar kewenangan sektor kesehatan.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengadakan bakti sosial pengobatan gratis satu kali dalam setahun saat hari jadi kabupaten.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu usulan pembangunan jembatan penyeberangan selesai terlebih dahulu beberapa tahun ke depan.",
        points: 3,
      },
    ]),
    explanation:
      "Pelayanan publik berkeadilan mengatasi hambatan akses geografis dan biaya tidak langsung (transportasi) melalui desain layanan jemput bola terjadwal dan penguatan kapasitas layanan dasar di lokasi warga.",
  },
  {
    code: "TKP-139",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang pemohon merekam proses layanan di loket Anda menggunakan ponselnya sambil berbicara keras seolah menuduh kantor Anda mempersulit warga, padahal dokumennya sendiri memang belum ditandatangani pihak berwenang sesuai aturan. Sikap paling tepat dan tenang yang Anda tunjukkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Merampas ponsel pemohon dan meminta petugas keamanan menghapus rekaman tersebut secara paksa.",
        points: 1,
      },
      {
        key: "B",
        text: "Tetap bersikap tenang, sopan, dan transparan menjelaskan dasar regulasi serta dokumen spesifik yang perlu dilengkapi, menawarkan bantuan informasi cara mengurusnya, serta menjaga privasi data pemohon lain di sekitar loket.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghentikan layanan dan pergi meninggalkan loket sampai pemohon mematikan kameranya.",
        points: 2,
      },
      {
        key: "D",
        text: "Merekam balik pemohon menggunakan ponsel pribadi saya sebagai barang bukti.",
        points: 3,
      },
      {
        key: "E",
        text: "Menjelaskan syarat yang kurang dengan suara datar dan singkat agar cepat selesai direkam.",
        points: 4,
      },
    ]),
    explanation:
      "Di era keterbukaan digital, ketenangan, kejernihan penjelasan berbasis aturan, empati solutif, dan perlindungan privasi warga lain di loket justru membuktikan profesionalisme ASN secara autentik.",
  },
  {
    code: "TKP-140",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Unit pelayanan Anda memiliki kanal pengaduan resmi yang terintegrasi nasional, namun rata-rata tindak lanjut laporan dari bidang teknis terkait sering melewati batas waktu 5 hari karena alur disposisi masih manual. Sebagai koordinator pengaduan publik, inovasi perbaikan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menutup sementara kanal pengaduan ketika jumlah laporan sedang menumpuk agar tidak melampaui batas waktu.",
        points: 1,
      },
      {
        key: "B",
        text: "Membangun alur eskalasi otomatis berdasarkan kategori laporan ke narahubung bidang teknis dengan pengingat tenggat (SLA reminder), dasbor pantauan pimpinan, dan pembaruan status transparan ke pelapor.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung menutup tiket pengaduan pada hari ke-4 dengan jawaban normatif 'akan segera ditindaklanjuti' agar skor SLA tetap hijau.",
        points: 2,
      },
      {
        key: "D",
        text: "Menambah jam lembur staf penerima aduan untuk mencetak dan mengantar kertas disposisi lebih cepat.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengingatkan kepala bidang teknis secara manual lewat pesan singkat setiap minggu.",
        points: 4,
      },
    ]),
    explanation:
      "Perbaikan tata kelola pengaduan harus menyentuh akar kelambatan disposisi lewat otomasi routing, pengingat SLA, transparansi status kepada warga, dan menghindari manipulasi status tiket.",
  },
  {
    code: "TKP-141",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Di ruang layanan terpadu, seorang warga dengan gangguan kecemasan/disabilitas mental datang sendiri untuk mengurus surat keterangan dan tampak sangat panik karena suara panggilan antrean yang terlalu bising dan keramaian ruang tunggu. Sikap pelayanan inklusif terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memintanya menunggu di luar gedung sampai ruang tunggu sepi pada sore hari.",
        points: 2,
      },
      {
        key: "B",
        text: "Mendekatinya dengan tenang dan ramah, mengarahkannya ke ruang layanan khusus/sudut yang lebih tenang, mendampingi proses pengurusan dengan komunikasi jelas tidak terburu-buru sesuai SOP prioritas, dan mengusulkan penyediaan ruang tenang ramah disabilitas.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikannya karena disabilitas prioritas dianggap hanya untuk pengguna kursi roda dan lansia.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta petugas keamanan mengawalnya berdiri di dekat loket depan agar cepat selesai.",
        points: 3,
      },
      {
        key: "E",
        text: "Mendampinginya dengan sabar di sudut ruangan yang lebih sepi sampai dokumennya selesai diproses.",
        points: 4,
      },
    ]),
    explanation:
      "Pelayanan ramah disabilitas mencakup ragam disabilitas fisik, sensorik, maupun mental/psikososial. Menggabungkan pendampingan penuh empati dengan usulan fasilitas ruang tenang mencerminkan standar inklusivitas tertinggi.",
  },
  {
    code: "TKP-142",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Sebuah komunitas pelaku usaha mikro mengeluhkan bahwa formulir perizinan usaha daerah terlalu panjang dan meminta tiga lampiran data yang sebenarnya sudah pernah mereka daftarkan di sistem dinas lain. Sebagai analis layanan perizinan, respons paling konstruktif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menjelaskan bahwa formulir tersebut sudah berlaku sejak lama sehingga pelaku usaha harus tetap mengisinya ulang.",
        points: 1,
      },
      {
        key: "B",
        text: "Menampung masukan tersebut, memetakan data yang tumpang tindih, lalu mengusulkan penyederhanaan formulir dan pertukaran data antar-dinas agar pelaku usaha cukup menyerahkan data yang belum tersedia saja.",
        points: 5,
      },
      {
        key: "C",
        text: "Memperbolehkan komunitas tersebut mengosongkan tiga lampiran itu secara informal tanpa mengubah ketentuan.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyediakan contoh isian formulir yang sudah terisi agar mereka lebih cepat menyalin data berulang.",
        points: 4,
      },
      {
        key: "E",
        text: "Mencatat keluhan mereka pada buku saran untuk dibaca saat evaluasi tahun depan.",
        points: 3,
      },
    ]),
    explanation:
      "Deregulasi dan debirokratisasi berorientasi warga menjawab keluhan redundansi data dengan membenahi proses bisnis dan integrasi antar-dinas secara legal dan terukur.",
  },
  {
    code: "TKP-143",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda menemukan adanya praktik calo di area luar pagar kantor pelayanan yang menawarkan jasa percepatan berkas dengan memungut biaya tinggi kepada warga yang kurang paham prosedur, padahal layanan resmi di dalam gedung gratis dan mudah. Langkah terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena calo tersebut beroperasi di luar pagar kantor, bukan di dalam ruang loket.",
        points: 1,
      },
      {
        key: "B",
        text: "Melaporkan indikasi percaloan kepada pimpinan dan aparat ketertiban, memperkuat edukasi terbuka bahwa layanan gratis dan mudah diurus sendiri, serta memeriksa apakah ada oknum internal yang bermain di baliknya.",
        points: 5,
      },
      {
        key: "C",
        text: "Keluar pagar sendirian untuk bertengkar dan mengusir para calo tersebut secara emosional.",
        points: 2,
      },
      {
        key: "D",
        text: "Hanya memasang stiker kecil 'Hindari Calo' di kaca loket bagian dalam.",
        points: 4,
      },
      {
        key: "E",
        text: "Menolak seluruh berkas warga yang tampak pernah dibantu orang lain tanpa memberi penjelasan.",
        points: 3,
      },
    ]),
    explanation:
      "Pemberantasan percaloan menuntut tiga langkah terpadu: koordinasi penertiban resmi, transparansi & kemudahan akses layanan langsung bagi warga, serta audit celah keterlibatan oknum internal.",
  },

  // -------------------- JEJARING KERJA (TKP-144 s.d. TKP-150) --------------------
  {
    code: "TKP-144",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda memimpin tim penyusunan program penanggulangan banjir perkotaan yang melibatkan tiga pemerintah daerah bertetangga (hulu, tengah, dan hilir). Daerah hulu enggan mengalokasikan anggaran konservasi lahan karena merasa dampak banjir terbesar justru dialami daerah hilir. Pendekatan kolaboratif terbaik yang Anda bangun adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memfokuskan seluruh anggaran di daerah hilir saja untuk membangun tanggul beton setinggi mungkin.",
        points: 2,
      },
      {
        key: "B",
        text: "Memfasilitasi forum kerja sama antardaerah berbasis data ekosistem DAS terpadu dan mengusulkan skema insentif jasa lingkungan/pendanaan bersama (cost-sharing) sehingga daerah hulu memperoleh manfaat fiskal nyata atas upaya konservasinya.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyalahkan daerah hulu di media massa agar mendapat tekanan publik.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengirim surat imbauan normatif agar daerah hulu menunjukkan solidaritas kepada daerah hilir.",
        points: 3,
      },
      {
        key: "E",
        text: "Menggelar rapat koordinasi berkala untuk menyamakan persepsi tanpa menyentuh skema pendanaan bersama.",
        points: 4,
      },
    ]),
    explanation:
      "Kolaborasi lintas wilayah yang berkelanjutan menyelaraskan kepentingan bersama lewat skema insentif berkeadilan (pembayaran jasa lingkungan / cost-sharing), bukan sekadar imbauan moral atau saling menyalahkan.",
  },
  {
    code: "TKP-145",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam proyek riset kebijakan bersama lembaga internasional dan kementerian teknis, terjadi perbedaan metode analisis yang tajam antara konsultan ahli asing dengan tim analis lokal yang lebih memahami konteks sosial lapangan. Suasana rapat mulai tegang. Peran kolaboratif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengikuti seluruh metode konsultan asing karena dianggap lebih berstandar global.",
        points: 2,
      },
      {
        key: "B",
        text: "Menolak seluruh masukan konsultan asing agar tim lokal terlihat berdaulat penuh.",
        points: 1,
      },
      {
        key: "C",
        text: "Menjembatani dialog berbasis tujuan riset bersama dengan memadukan ketajaman metodologi global konsultan asing dan validitas konteks lokal tim dalam negeri menjadi kerangka hibrida yang disepakati bersama.",
        points: 5,
      },
      {
        key: "D",
        text: "Memisahkan dua laporan terpisah agar masing-masing pihak tidak perlu berkompromi.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta pimpinan proyek memutuskan satu metode saja lewat voting cepat.",
        points: 4,
      },
    ]),
    explanation:
      "Sinergi kemitraan global yang setara menggabungkan keunggulan metodologi internasional dengan kedalaman konteks lokal melalui dialog konstruktif, bukan subordinasi maupun penolakan defensif.",
  },
  {
    code: "TKP-146",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Salah satu anggota tim lintas unit yang sangat diandalkan berulang kali tidak hadir dalam rapat koordinasi mingguan dan terlambat mengirim bagian pekerjaannya tanpa kabar, padahal ia sebelumnya sangat kooperatif. Sebagai ketua proyek, langkah pertama yang paling bijak Anda ambil adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung mengirim surat keluhan resmi kepada kepala unit asalnya agar ia diganti dan diberi sanksi.",
        points: 2,
      },
      {
        key: "B",
        text: "Menghubunginya secara pribadi dengan empati untuk mencari tahu kendala yang sedang dihadapi, lalu bersama-sama menyusun penyesuaian dukungan atau pembagian peran yang realistis agar target proyek dan hubungan kerja tetap terjaga.",
        points: 5,
      },
      {
        key: "C",
        text: "Membiarkannya saja dan diam-diam membagi tugasnya ke anggota lain tanpa membicarakannya.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyindir ketidakhadirannya di grup proyek bersama agar ia merasa tidak enak hati.",
        points: 1,
      },
      {
        key: "E",
        text: "Mengirim pesan pengingat tegas mengenai jadwal tenggat proyek berikutnya.",
        points: 4,
      },
    ]),
    explanation:
      "Perubahan perilaku mendadak pada rekan yang biasanya kooperatif perlu didekati dengan komunikasi personal empatik terlebih dahulu sebelum mengambil langkah administratif, guna menemukan solusi tepat sasaran.",
  },
  {
    code: "TKP-147",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Unit Anda berhasil mengembangkan templat otomasi pelaporan kinerja yang memangkas waktu kerja hingga 70%. Beberapa unit kerja di dinas lain tertarik memakainya, sementara rekan di unit Anda mengusulkan agar templat itu disimpan untuk unit sendiri saja supaya unit Anda selalu menjadi juara kinerja terbaik. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyetujui usulan rekan agar keunggulan kompetitif unit kita tidak tersaingi unit lain.",
        points: 1,
      },
      {
        key: "B",
        text: "Mendorong budaya berbagi pengetahuan dengan membagikan templat beserta panduan penggunaannya secara resmi kepada unit lain agar kinerja keseluruhan organisasi dan layanan kepada masyarakat meningkat bersama.",
        points: 5,
      },
      {
        key: "C",
        text: "Membagikan versi lama yang fiturnya kurang lengkap saja kepada unit lain.",
        points: 2,
      },
      {
        key: "D",
        text: "Bersedia membagikan templat tersebut hanya jika unit lain memberikan imbalan anggaran kegiatan.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengirimkan file mentahnya begitu saja tanpa penjelasan agar tidak merepotkan tim saya.",
        points: 4,
      },
    ]),
    explanation:
      "ASN bekerja untuk kemajuan organisasi dan publik secara menyeluruh, bukan memenangkan ego antarunit. Berbagi inovasi lengkap dengan panduan mendorong replikasi manfaat yang luas.",
  },
  {
    code: "TKP-148",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam rapat persiapan acara besar lintas instansi, panitia dari instansi mitra membuat kekeliruan teknis yang menyebabkan jadwal gladi bersih mundur satu jam. Suasana mulai memanas dan beberapa rekan dari instansi Anda hendak menyalahkan mereka di forum terbuka. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut menegaskan bahwa keterlambatan sepenuhnya kesalahan instansi mitra agar tim kita bersih.",
        points: 1,
      },
      {
        key: "B",
        text: "Meredam ketegangan, mengajak semua pihak fokus menyusun ulang jadwal penyesuaian agar gladi bersih tetap efektif, lalu membahas perbaikan koordinasi secara konstruktif dalam evaluasi internal tanpa mempermalukan mitra.",
        points: 5,
      },
      {
        key: "C",
        text: "Memilih diam di pojok ruangan sambil menunggu pertengkaran mereda sendiri.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta mitra segera meminta maaf secara terbuka sebelum gladi bersih dilanjutkan.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengajak rekan-rekan saya menenangkan diri dan langsung memulai gladi bersih dengan jadwal yang dipadatkan.",
        points: 4,
      },
    ]),
    explanation:
      "Menjaga kemitraan lintas instansi pada saat krisis menuntut fokus pada pemulihan eksekusi lapangan (problem-solving) serta evaluasi yang bermartabat, bukan mencari kambing hitam.",
  },
  {
    code: "TKP-149",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda diminta membangun jejaring kemitraan dengan komunitas disabilitas, organisasi perempuan, dan serikat pekerja dalam penyusunan rencana strategis daerah 5 tahunan. Agar pelibatan mereka benar-benar bermakna dan bukan sekadar tanda tangan daftar hadir, pendekatan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengundang mereka pada acara pengesahan akhir saja agar dokumen sudah rapi dan tidak banyak revisi.",
        points: 1,
      },
      {
        key: "B",
        text: "Melibatkan mereka sejak tahap identifikasi masalah dan perancangan program dengan format diskusi yang aksesibel, mendokumentasikan masukan secara transparan, serta menyampaikan umpan balik mengenai bagaimana usulan mereka diakomodasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengirimkan formulir survei daring panjang tanpa membuka ruang diskusi tatap muka.",
        points: 3,
      },
      {
        key: "D",
        text: "Hanya mengundang satu organisasi yang paling sering bekerja sama dengan pemda agar koordinasi mudah.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengadakan satu sesi dengar pendapat di awal perencanaan tanpa menyampaikan tindak lanjut hasil akhirnya.",
        points: 4,
      },
    ]),
    explanation:
      "Kemitraan partisipatif yang kredibel mencakup pelibatan sejak hulu, aksesibilitas ruang dialog, serta akuntabilitas umpan balik (closing the feedback loop) kepada seluruh pemangku kepentingan.",
  },
  {
    code: "TKP-150",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dua bidang di kantor Anda sedang merencanakan pembelian sistem survei kepuasan pelanggan masing-masing dari vendor berbeda, padahal kebutuhan fungsionalnya hampir identik. Sebagai staf yang mengetahui rencana kedua bidang tersebut, inisiatif kolaboratif terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkan masing-masing bidang membeli sendiri karena pagu anggarannya sudah terpisah.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengusulkan pertemuan sinkronisasi kedua kepala bidang untuk mengonsolidasikan kebutuhan menjadi satu sistem terpadu lintas bidang yang hemat anggaran, seragam datanya, dan saling terintegrasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta salah satu bidang membatalkan rencananya tanpa menawarkan solusi berbagi sistem.",
        points: 2,
      },
      {
        key: "D",
        text: "Memberi tahu secara informal kepada staf bidang lain bahwa bidang saya juga berencana membeli sistem serupa.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu proses pengadaan selesai baru nanti mengusulkan integrasi antar kedua sistem berbeda.",
        points: 3,
      },
    ]),
    explanation:
      "Sinergi internal sebelum belanja anggaran mencegah pemborosan APBN/APBD dan menghindari fragmentasi sistem informasi (silo) antarbidang.",
  },

  // -------------------- SOSIAL BUDAYA (TKP-151 s.d. TKP-157) --------------------
  {
    code: "TKP-151",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda ditugaskan memimpin proyek pembangunan fasilitas air bersih di wilayah terpencil yang dihuni dua komunitas adat berbeda yang secara historis pernah berselisih mengenai batas hak ulayat sumber mata air. Pendekatan sosial budaya paling tepat sebelum memulai konstruksi adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung menurunkan alat berat dengan pengawalan ketat karena proyek menggunakan anggaran negara.",
        points: 1,
      },
      {
        key: "B",
        text: "Menginisiasi mediasi kultural yang netral bersama tokoh adat kedua komunitas dan pemerintah desa guna menyepakati tata kelola pembagian akses air bersih yang adil serta keterlibatan bersama dalam pemeliharaan fasilitas.",
        points: 5,
      },
      {
        key: "C",
        text: "Membangun fasilitas hanya untuk salah satu komunitas yang paling kooperatif saja.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunda proyek tanpa batas waktu sampai kedua komunitas berdamai sendiri tanpa fasilitasi.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengundang perwakilan kedua komunitas dalam rapat formal di kantor kabupaten tanpa mengunjungi lokasi adat.",
        points: 4,
      },
    ]),
    explanation:
      "Sensitivitas konflik (conflict-sensitive development) memastikan pembangunan infrastruktur justru menjadi jembatan perdamaian melalui kesepakatan akses adil dan pengelolaan bersama kedua komunitas.",
  },
  {
    code: "TKP-152",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di unit kerja Anda bergabung seorang pegawai baru penyandang disabilitas daksa (pengguna kursi roda) yang kompetensinya sangat baik. Namun, sebagian rekan kerja kerap secara berlebihan mengambil alih tugas-tugasnya karena merasa 'kasihan' sehingga ia justru merasa tidak diberdayakan. Sikap sosial budaya inklusif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut mengambil alih sebagian besar pekerjaannya agar ia tidak perlu lelah bekerja.",
        points: 2,
      },
      {
        key: "B",
        text: "Memperlakukannya sebagai rekan profesional yang setara dengan standar kepercayaan kerja sama, memastikan aksesibilitas lingkungan kerja terpenuhi, menawarkan bantuan hanya saat diminta/dibutuhkan, serta mengedukasi rekan lain tentang etika berinteraksi dengan penyandang disabilitas.",
        points: 5,
      },
      {
        key: "C",
        text: "Membiarkannya menghadapi hambatan fisik kantor sendiri tanpa memedulikan aksesibilitas ruangan.",
        points: 1,
      },
      {
        key: "D",
        text: "Memperlakukannya setara dalam pekerjaan saya sendiri tanpa mengingatkan rekan lain yang bersikap berlebihan.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengusulkan agar ia dipindahkan ke pekerjaan administratif jarak jauh dari rumah saja.",
        points: 3,
      },
    ]),
    explanation:
      "Inklusivitas sejati berlandaskan perspektif hak dan kesetaraan (bukan belas kasihan/charity model): sediakan aksesibilitas lingkungan, lalu hormati kemandirian dan kompetensi profesionalnya secara setara.",
  },
  {
    code: "TKP-153",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Dalam rapat perencanaan festival daerah, muncul perdebatan keras antara kelompok yang menginginkan panggung musik modern saja demi menarik wisatawan muda dan kelompok budayawan yang khawatir kesenian tradisional lokal makin terpinggirkan. Sebagai perwakilan dinas terkait, gagasan harmonisasi budaya terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memilih konsep musik modern sepenuhnya agar target jumlah pengunjung dan pendapatan tiket maksimal.",
        points: 2,
      },
      {
        key: "B",
        text: "Merancang konsep kolaborasi lintas generasi yang memadukan panggung kesenian tradisional yang dikemas kreatif dengan musisi muda/modern serta ruang edukasi budaya lokal sehingga keduanya saling mengangkat daya tarik.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak seluruh unsur modern agar kemurnian acara tetap terjaga meskipun penonton sepi.",
        points: 3,
      },
      {
        key: "D",
        text: "Membatalkan festival karena kedua kelompok tidak kunjung sepakat.",
        points: 1,
      },
      {
        key: "E",
        text: "Membagi dua hari terpisah tanpa ada interaksi atau kolaborasi antara seni tradisional dan modern.",
        points: 4,
      },
    ]),
    explanation:
      "Pelestarian budaya adaptif menjembatani tradisi dan modernitas secara kolaboratif sehingga generasi muda mengenal warisan daerahnya dengan bangga sekaligus memberi panggung bermartabat bagi budayawan lokal.",
  },
  {
    code: "TKP-154",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Saat bertugas mendampingi distribusi bantuan di wilayah yang baru terdampak gempa, Anda mendapati warga setempat memiliki pantangan adat tertentu terhadap penempatan tenda darurat di area bukit yang dianggap sakral, padahal area tersebut tampak strategis secara visual. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap mendirikan tenda di bukit tersebut karena kondisi darurat meniadakan seluruh aturan adat.",
        points: 1,
      },
      {
        key: "B",
        text: "Menghormati kearifan lokal warga sambil berdialog cepat bersama tokoh setempat dan tim teknis keselamatan untuk memilih lokasi alternatif yang sama-sama aman dari bahaya susulan sekaligus sesuai norma adat.",
        points: 5,
      },
      {
        key: "C",
        text: "Membiarkan warga memilih lokasi sendiri meskipun berada di zona rawan longsor susulan.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunda pendirian tenda pengungsian sampai warga mau mengubah keyakinan adatnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Langsung memindahkan tenda ke lahan jauh di desa tetangga tanpa berkonsultasi dengan warga.",
        points: 4,
      },
    ]),
    explanation:
      "Manajemen darurat yang sensitif budaya tetap menjaga standar keselamatan jiwa secara mutlak sembari mencari solusi lokasi aman yang menghormati kearifan lokal masyarakat setempat.",
  },
  {
    code: "TKP-155",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda dipromosikan memimpin sebuah tim yang mayoritas anggotanya jauh lebih senior secara usia dan masa kerja dibanding Anda. Di awal penugasan, terasa ada sikap canggung dan keraguan dari sebagian senior terhadap kepemimpinan Anda yang lebih muda. Strategi adaptasi sosial budaya terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menunjukkan ketegasan otoriter sejak hari pertama agar seluruh senior tunduk pada jabatan saya.",
        points: 1,
      },
      {
        key: "B",
        text: "Menghormati pengalaman dan ketokohan mereka dengan rendah hati, aktif mendengarkan masukan historis unit, melibatkan mereka dalam pengambilan keputusan, sembari membuktikan kompetensi dan keadilan kinerja secara konsisten.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyerahkan seluruh keputusan kepada pegawai paling senior agar saya tidak dianggap lancang.",
        points: 2,
      },
      {
        key: "D",
        text: "Hanya bekerja dekat dengan pegawai muda saja dan memberi tugas rutin ringan kepada para senior.",
        points: 3,
      },
      {
        key: "E",
        text: "Bersikap ramah dan menjaga jarak formal sambil fokus pada pencapaian target administratif.",
        points: 4,
      },
    ]),
    explanation:
      "Kepemimpinan lintas generasi dalam budaya Indonesia memadukan penghormatan tulus pada senioritas (unggah-ungguh) dengan integritas kompetensi dan kepemimpinan partisipatif.",
  },
  {
    code: "TKP-156",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di lingkungan kantor yang beragam latar belakang, seorang rekan kerja baru yang berasal dari kelompok minoritas tampak selalu makan sendirian dan jarang diajak berbincang oleh rekan-rekan lain yang sudah lama membentuk kelompok pertemanan akrab. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena ia sendiri yang harus berusaha mendekati kelompok pertemanan lama.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengajaknya makan siang dan berbincang dengan hangat, mengenalkannya secara natural ke lingkaran rekan kerja lain, serta membangun iklim pergaulan kantor yang terbuka bagi siapa pun tanpa sekat.",
        points: 5,
      },
      {
        key: "C",
        text: "Hanya menyapanya sekadarnya jika kebetulan berpapasan di koridor.",
        points: 3,
      },
      {
        key: "D",
        text: "Menemaninya makan berdua sesekali tetapi tetap tidak mengajaknya bergabung dengan rekan lain.",
        points: 4,
      },
      {
        key: "E",
        text: "Menganggap wajar jika pegawai dari latar belakang berbeda lebih nyaman menyendiri.",
        points: 1,
      },
    ]),
    explanation:
      "Inklusivitas aktif di ruang kerja bukan sekadar tidak memusuhi, melainkan berinisiatif merangkul rekan yang terisolasi dan membangun jembatan sosial lintas latar belakang.",
  },
  {
    code: "TKP-157",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Saat melakukan survei evaluasi program sosial ke rumah-rumah warga kurang mampu, seorang anggota tim Anda mengambil foto kondisi dalam rumah warga secara sembarangan lalu berniat mengunggahnya ke akun media sosial pribadinya dengan keterangan bernada mengasihani demi 'konten inspiratif'. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena unggahan tersebut bisa membuat masyarakat tahu betapa kerasnya kerja tim kita.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera mengingatkan rekan tersebut secara santun bahwa dokumentasi kedinasan wajib menghormati martabat, privasi, dan persetujuan warga (informed consent), serta tidak boleh mengeksploitasi kemiskinan untuk konten pribadi.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyarankannya cukup memburamkan wajah warga saja lalu tetap mengunggahnya ke akun pribadi.",
        points: 3,
      },
      {
        key: "D",
        text: "Diam saja saat di lapangan lalu menghapus fotonya dari grup kerja tanpa memberi edukasi etika.",
        points: 4,
      },
      {
        key: "E",
        text: "Ikut berfoto bersama di depan rumah warga untuk dokumentasi media sosial pribadi juga.",
        points: 2,
      },
    ]),
    explanation:
      "Kepekaan sosial budaya dan etika pelayanan menuntut penghormatan tinggi terhadap martabat serta privasi masyarakat penerima manfaat (anti-eksploitasi kemiskinan di ruang digital).",
  },
];
