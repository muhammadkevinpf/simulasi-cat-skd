import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Batch 2 TKP Bagian 1 (TKP-046 s.d. TKP-067):
 * Pelayanan Publik (8), Jejaring Kerja (7), Sosial Budaya (7)
 */
export const TKP_QUESTIONS_BATCH_2_PART_1: SeedQuestion[] = [
  // -------------------- PELAYANAN PUBLIK (TKP-046 s.d. TKP-053) --------------------
  {
    code: "TKP-046",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang ibu datang membawa bayi yang sedang rewel ke ruang pelayanan publik untuk mengurus akta kelahiran. Ruang tunggu sangat padat dan belum tersedia ruang menyusui khusus yang layak di lantai tersebut. Sikap Anda sebagai petugas pelayanan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Meminta ibu tersebut menenangkan bayinya di luar gedung agar tidak mengganggu konsentrasi petugas loket.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyapa dengan ramah, mengarahkannya ke area tunggu yang lebih nyaman/privat serta jalur prioritas ibu menyusui sesuai SOP, dan mengusulkan penyediaan ruang laktasi ke bagian umum.",
        points: 5,
      },
      {
        key: "C",
        text: "Mempersilakannya tetap duduk di antrean reguler sambil berharap gilirannya segera tiba.",
        points: 2,
      },
      {
        key: "D",
        text: "Memberinya air minum dan menyarankan agar berkasnya diwakilkan suaminya saja besok.",
        points: 3,
      },
      {
        key: "E",
        text: "Memeriksa kelengkapan berkasnya terlebih dahulu di kursi tunggu agar saat dipanggil prosesnya lebih cepat.",
        points: 4,
      },
    ]),
    explanation:
      "Kelompok rentan (ibu dengan bayi/balita) berhak atas layanan prioritas dan ruang yang ramah. Menggabungkan empati segera dengan usulan perbaikan sarana mencerminkan pelayanan publik prima.",
  },
  {
    code: "TKP-047",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda bertugas mengelola kanal layanan pengaduan warga berbasis pesan instan resmi kantor. Pada pukul 15.45 WIB, masuk puluhan pesan warga yang menanyakan status bantuan sosial yang belum cair. Banyak pesan bernada kecewa. Tindakan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menutup aplikasi pesan lebih awal karena hampir jam pulang dan akan membalasnya minggu depan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyusun informasi jawaban standar yang akurat berdasarkan konfirmasi bidang teknis, membalas pesan secara empatik dan transparan mengenai jadwal pencairan, serta mencatat kasus khusus untuk ditindaklanjuti.",
        points: 5,
      },
      {
        key: "C",
        text: "Membalas seluruh pesan dengan balasan singkat 'sedang diproses' tanpa mengecek perkembangan riil.",
        points: 3,
      },
      {
        key: "D",
        text: "Hanya membalas pesan yang bahasanya sopan dan mengabaikan pesan yang bernada marah.",
        points: 2,
      },
      {
        key: "E",
        text: "Membalas sebagian pesan yang sempat hari ini dan melanjutkan sisanya esok pagi.",
        points: 4,
      },
    ]),
    explanation:
      "Layanan pengaduan publik yang responsif mengutamakan akurasi informasi, empati pada kekecewaan warga, serta kejelasan tindak lanjut tanpa diskriminasi.",
  },
  {
    code: "TKP-048",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang pemohon salah mendatangi instansi Anda karena mengira pengurusan surat rekomendasi usaha kuliner berada di dinas Anda, padahal kewenangannya berada di dinas lain yang lokasinya berada di kompleks perkantoran yang sama. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung mengatakan 'salah kantor' lalu memanggil nomor antrean berikutnya.",
        points: 1,
      },
      {
        key: "B",
        text: "Menjelaskan dengan ramah instansi yang tepat, menunjukkan arah gedung atau kanal daring resminya, serta membantu menginformasikan persyaratan umum agar warga tidak bolak-balik.",
        points: 5,
      },
      {
        key: "C",
        text: "Memberi tahu nama dinas yang benar secara singkat tanpa menjelaskan lokasinya.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyuruh warga tersebut bertanya sendiri kepada petugas parkir di depan.",
        points: 2,
      },
      {
        key: "E",
        text: "Menuliskan nama dinas tujuan dan nomor telepon resminya di secarik kertas.",
        points: 4,
      },
    ]),
    explanation:
      "Prinsip 'no wrong door' dalam pelayanan publik modern menuntut petugas membantu mengarahkan warga secara jelas dan ramah hingga mereka mengetahui langkah yang benar.",
  },
  {
    code: "TKP-049",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Setelah selesai dibantu mengurus dokumen yang memang gratis sesuai aturan, seorang warga yang sangat berterima kasih menyelipkan amplop berisi uang ke meja Anda sambil berkata itu sekadar 'uang kopi'. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menerimanya agar tidak menyinggung perasaan warga yang berniat baik.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara halus dan penuh senyum sambil menjelaskan bahwa seluruh layanan gratis dan sudah menjadi kewajiban ASN melayani masyarakat, lalu mengajaknya mengisi survei kepuasan layanan.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak dengan nada keras di depan warga lain agar semua tahu saya anti-suap.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyuruh warga memasukkan uang tersebut ke kotak sumbangan kantor.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengembalikan amplop tersebut secara sopan dengan ucapan terima kasih.",
        points: 4,
      },
    ]),
    explanation:
      "Menolak gratifikasi tetap harus disertai sikap santun dan edukatif agar masyarakat semakin percaya pada integritas layanan gratis tanpa merasa dipermalukan.",
  },
  {
    code: "TKP-050",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda melihat antrean pengambilan nomor layanan memanjang hingga keluar ruangan karena banyak warga lanjut usia dan pekerja harian kesulitan mengisi formulir daring di ponsel mereka. Sebagai koordinator layanan harian, inisiatif terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena masyarakat harus membiasakan diri dengan layanan digital mandiri.",
        points: 1,
      },
      {
        key: "B",
        text: "Menugaskan petugas pendamping (pojok bantu) di area depan untuk membantu pengisian daring, menyediakan panduan visual besar, serta mengevaluasi penyederhanaan antarmuka formulir bersama tim IT.",
        points: 5,
      },
      {
        key: "C",
        text: "Menambah kursi plastik di luar ruangan agar warga tidak pegal saat mengantre lama.",
        points: 3,
      },
      {
        key: "D",
        text: "Membatasi kuota antrean harian agar kerumunan di luar ruangan berkurang.",
        points: 2,
      },
      {
        key: "E",
        text: "Membantu secara langsung beberapa warga yang terlihat paling bingung di sela waktu luang.",
        points: 4,
      },
    ]),
    explanation:
      "Transformasi digital layanan publik tidak boleh meninggalkan warga yang memiliki keterbatasan literasi digital. Solusi pojok bantu sekaligus penyederhanaan UX adalah langkah sistemik terbaik.",
  },
  {
    code: "TKP-051",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang warga asing (WNA) pemegang izin tinggal resmi datang ke kantor pelayanan untuk mengurus administrasi sesuai haknya, namun ia kesulitan berbahasa Indonesia dengan lancar. Rekan-rekan di loket sebelah tampak saling lempar karena tidak percaya diri berbahasa Inggris. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut menghindar agar tidak salah berbicara di depan pemohon asing.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyambut dengan ramah, membantu melayani menggunakan bahasa Inggris sederhana yang jelas dibantu aplikasi penerjemah resmi jika perlu, serta memastikan hak layanannya terpenuhi sesuai aturan.",
        points: 5,
      },
      {
        key: "C",
        text: "Memintanya datang kembali bersama penerjemah tersumpah.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunjuk papan persyaratan berbahasa Indonesia dan berharap ia memahaminya sendiri.",
        points: 3,
      },
      {
        key: "E",
        text: "Mencarikan rekan dari bidang lain yang paling fasih berbahasa Inggris sambil mempersilakan pemohon menunggu.",
        points: 4,
      },
    ]),
    explanation:
      "Pelayanan publik profesional bersifat proaktif, ramah, dan solutif menghadapi kendala bahasa dengan memanfaatkan teknologi bantu secara tepat.",
  },
  {
    code: "TKP-052",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Terjadi kesalahan cetak satu huruf pada nama pemohon di dokumen resmi yang baru saja Anda serahkan. Pemohon baru menyadarinya saat masih berada di lobi dan kembali ke loket Anda. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyuruhnya mengambil nomor antrean baru dari awal karena dokumen sudah diserahkan.",
        points: 1,
      },
      {
        key: "B",
        text: "Meminta maaf dengan tulus atas kekeliruan cetak tersebut, segera memverifikasi data asal dan menerbitkan dokumen perbaikan tanpa biaya dan tanpa memintanya mengantre ulang.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyampaikan bahwa beda satu huruf tidak terlalu masalah selama nomor induknya sama.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta pemohon meninggalkan berkasnya dan mengambil hasil perbaikannya tiga hari lagi.",
        points: 3,
      },
      {
        key: "E",
        text: "Memperbaiki dokumen tersebut setelah melayani tiga orang antrean berikutnya.",
        points: 4,
      },
    ]),
    explanation:
      "Kesalahan internal instansi wajib segera diperbaiki secara bertanggung jawab tanpa membebani warga dengan antrean ulang atau biaya tambahan.",
  },
  {
    code: "TKP-053",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Di unit layanan Anda, jam istirahat siang sering dimanfaatkan pemohon pekerja kantoran untuk mengurus dokumen karena mereka tidak bisa izin di jam kerja pagi. Namun loket selalu tutup serentak selama satu jam penuh. Gagasan pelayanan terbaik yang dapat Anda usulkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mempertahankan penutupan serentak karena hak istirahat pegawai tidak boleh diganggu.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengusulkan skema piket istirahat bergantian (shift istirahat) sehingga seluruh pegawai tetap mendapat hak istirahat penuh sementara minimal sebagian loket tetap buka melayani masyarakat.",
        points: 5,
      },
      {
        key: "C",
        text: "Melarang pegawai beristirahat pada siang hari agar semua loket tetap buka.",
        points: 1,
      },
      {
        key: "D",
        text: "Membuka loket di jam istirahat hanya pada hari Jumat saja.",
        points: 4,
      },
      {
        key: "E",
        text: "Memasang kotak titipan berkas tanpa petugas jaga selama jam istirahat.",
        points: 3,
      },
    ]),
    explanation:
      "Skema shift istirahat bergantian merupakan inovasi layanan publik berkeadilan: hak istirahat pegawai tetap terpenuhi 100% dan warga pekerja tetap dapat terlayani di jam istirahat.",
  },

  // -------------------- JEJARING KERJA (TKP-054 s.d. TKP-060) --------------------
  {
    code: "TKP-054",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Tim Anda sedang mengerjakan penyusunan peta jalan layanan terpadu bersama tiga instansi daerah lain. Salah satu instansi mitra sangat lambat merespons email koordinasi sehingga jadwal hampir meleset. Langkah strategis Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyelesaikan peta jalan tanpa memasukkan bagian instansi tersebut.",
        points: 1,
      },
      {
        key: "B",
        text: "Menghubungi narahubung mitra secara langsung dengan pendekatan kolaboratif untuk menanyakan kendala yang mereka hadapi, lalu menawarkan sesi kerja singkat bersama untuk mempercepat penyelarasan.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengirimkan email pengingat berulang kali setiap jam dengan tembusan atasan mereka.",
        points: 3,
      },
      {
        key: "D",
        text: "Menunggu saja hingga mereka membalas karena masing-masing instansi punya kesibukan.",
        points: 2,
      },
      {
        key: "E",
        text: "Menelpon staf administrasi mereka untuk memastikan apakah email sudah diterima.",
        points: 4,
      },
    ]),
    explanation:
      "Kolaborasi lintas instansi membutuhkan komunikasi proaktif yang empatik dan berorientasi pemecahan kendala bersama, bukan sikap pasif atau konfrontatif.",
  },
  {
    code: "TKP-055",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Seorang rekan dari bidang lain datang meminta bantuan data historis dan penjelasan teknis karena bidangnya sedang menyiapkan paparan mendadak untuk pimpinan, sementara Anda juga sedang mengerjakan tugas rutin harian. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak karena saya hanya bertanggung jawab pada tugas bidang saya sendiri.",
        points: 1,
      },
      {
        key: "B",
        text: "Membantu menyediakan data yang diminta secara akurat sesuai kewenangan dan memberi penjelasan ringkas tanpa mengabaikan prioritas tugas utama saya.",
        points: 5,
      },
      {
        key: "C",
        text: "Memintanya mengirim surat permohonan resmi berjenjang terlebih dahulu meski sedang mendesak.",
        points: 3,
      },
      {
        key: "D",
        text: "Memberinya akses folder mentah begitu saja agar ia mencari sendiri.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyuruhnya kembali minggu depan saat beban kerja saya lebih santai.",
        points: 2,
      },
    ]),
    explanation:
      "Nilai Kolaboratif (BerAKHLAK) menghapus ego sektoral antarbidang dengan saling membantu mencapai tujuan bersama organisasi secara profesional.",
  },
  {
    code: "TKP-056",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda ditunjuk menjadi penghubung (liaison officer) kegiatan kemitraan antara pemerintah daerah dengan komunitas relawan kebencanaan setempat. Pada pertemuan awal, sebagian relawan skeptis karena merasa di masa lalu suara komunitas hanya dijadikan pelengkap seremoni. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membantah pendapat mereka dan menegaskan bahwa pemerintah selalu terbuka.",
        points: 2,
      },
      {
        key: "B",
        text: "Mendengarkan pengalaman mereka dengan tulus, mengakui pentingnya peran setara relawan, lalu menyusun mekanisme kerja bersama dengan pembagian peran dan evaluasi transparan.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengalihkan pembicaraan agar mereka tidak terus mengungkit masa lalu.",
        points: 1,
      },
      {
        key: "D",
        text: "Mencatat seluruh keluhan mereka untuk disampaikan kepada pimpinan dinas.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengajak komunitas lain yang lebih kooperatif saja agar rapat berjalan mulus.",
        points: 3,
      },
    ]),
    explanation:
      "Membangun kembali kepercayaan mitra eksternal membutuhkan kesediaan mendengar secara terbuka dan merancang kemitraan yang setara, bukan defensif.",
  },
  {
    code: "TKP-057",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Proyek bersama tim lintas unit berhasil meraih penghargaan tingkat nasional. Dalam forum apresiasi, pimpinan secara khusus memuji kontribusi Anda di hadapan banyak pihak. Respons yang paling tepat untuk memperkuat jejaring kerja tim adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menekankan bahwa keberhasilan ini memang berkat konsep utama yang saya rancang sendiri.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengucapkan terima kasih dengan rendah hati sembari menegaskan bahwa capaian tersebut merupakan hasil sinergi dan kerja keras seluruh anggota tim lintas unit.",
        points: 5,
      },
      {
        key: "C",
        text: "Tersenyum saja tanpa menyebut peran siapa pun agar acara cepat selesai.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyebut hanya satu rekan yang paling dekat dengan saya sebagai pendukung utama.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengucapkan terima kasih kepada pimpinan dan berjanji akan bekerja lebih keras lagi.",
        points: 4,
      },
    ]),
    explanation:
      "Berbagi apresiasi (sharing credit) kepada seluruh kontributor membangun rasa dihargai, loyalitas tim, dan fondasi jejaring kerja jangka panjang.",
  },
  {
    code: "TKP-058",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda dipindahkan ke unit kerja baru yang pola koordinasinya berbeda jauh dengan unit lama Anda. Agar cepat membangun jejaring kerja produktif di lingkungan baru tersebut, langkah pertama Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung mengkritik pola kerja lama mereka dan meminta semua mengikuti cara unit lama saya.",
        points: 1,
      },
      {
        key: "B",
        text: "Aktif berkenalan, menyimak alur kerja yang berjalan, memahami peran tiap rekan, lalu menawarkan ide perbaikan secara bertahap dengan tetap menghargai kebiasaan positif yang sudah ada.",
        points: 5,
      },
      {
        key: "C",
        text: "Menunggu rekan kerja baru menyapa dan mengajak saya berdiskusi terlebih dahulu.",
        points: 2,
      },
      {
        key: "D",
        text: "Fokus menyelesaikan tugas di meja sendiri selama tiga bulan pertama agar tidak salah langkah.",
        points: 3,
      },
      {
        key: "E",
        text: "Berkenalan dengan atasan langsung dan rekan satu meja saja terlebih dahulu.",
        points: 4,
      },
    ]),
    explanation:
      "Adaptasi jejaring kerja yang cerdas diawali dengan inisiatif membangun relasi, memahami konteks sistem yang ada, baru kemudian berkontribusi inovasi secara kolaboratif.",
  },
  {
    code: "TKP-059",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam rapat koordinasi persiapan pelayanan mudik terpadu bersama kepolisian, dinas perhubungan, dan dinas kesehatan, terjadi tumpang tindih rencana pendirian posko di satu titik sementara titik rawan lain belum tercover. Usulan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap mendirikan posko instansi saya di titik utama agar terlihat strategis di media.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengusulkan pemetaan bersama berbasis data titik rawan lalu membentuk posko terpadu di titik utama dan mendistribusikan personel ke titik rawan yang masih kosong.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta dinas lain saja yang mengalah pindah ke titik rawan yang jauh.",
        points: 2,
      },
      {
        key: "D",
        text: "Mencatat adanya tumpang tindih tersebut tanpa mengajukan solusi distribusi.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyerahkan penentuan lokasi posko sepenuhnya kepada pihak kepolisian.",
        points: 4,
      },
    ]),
    explanation:
      "Sinergi antarlembaga mengoptimalkan sumber daya bersama berbasis data kebutuhan masyarakat dan menghindari ego sektoral maupun tumpang tindih.",
  },
  {
    code: "TKP-060",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Sebuah perguruan tinggi lokal mengajukan tawaran kerja sama penelitian untuk mengevaluasi efektivitas program pemberdayaan ekonomi di dinas Anda secara cuma-cuma. Sikap Anda sebagai perencana program adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak karena khawatir hasil penelitian mereka menemukan kelemahan program dinas kami.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyambut baik peluang kemitraan tersebut, membahas ruang lingkup serta perlindungan data sesuai prosedur, lalu memanfaatkan temuan riset independen untuk menyempurnakan program.",
        points: 5,
      },
      {
        key: "C",
        text: "Menerima dengan syarat laporan penelitian hanya boleh memuat sisi positif program.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunda tanggapan hingga akhir tahun anggaran karena tidak ada anggaran khusus.",
        points: 3,
      },
      {
        key: "E",
        text: "Meneruskan surat tawaran tersebut ke bagian humas untuk dipelajari lebih lanjut.",
        points: 4,
      },
    ]),
    explanation:
      "Kemitraan terbuka dengan akademisi memperkuat kebijakan berbasis bukti (evidence-based policy) sekaligus menunjukkan kedewasaan organisasi menerima evaluasi objektif.",
  },

  // -------------------- SOSIAL BUDAYA (TKP-061 s.d. TKP-067) --------------------
  {
    code: "TKP-061",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda bertugas di daerah dengan tradisi gotong royong akhir pekan yang sangat kuat di lingkungan permukiman. Sebagai ASN pendatang baru yang tinggal di lingkungan tersebut, sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tidak pernah ikut karena akhir pekan adalah hak pribadi penuh untuk beristirahat di rumah.",
        points: 1,
      },
      {
        key: "B",
        text: "Turut berpartisipasi aktif dalam kegiatan gotong royong warga secara tulus untuk membaur, membangun kedekatan sosial, dan menghormati tradisi setempat.",
        points: 5,
      },
      {
        key: "C",
        text: "Hanya mengirimkan sumbangan uang setiap kali ada kerja bakti tanpa pernah hadir.",
        points: 3,
      },
      {
        key: "D",
        text: "Hadir sesekali saja saat ada pejabat daerah yang berkunjung ke lingkungan tersebut.",
        points: 2,
      },
      {
        key: "E",
        text: "Ikut serta jika sedang tidak ada kesibukan lain di luar rumah.",
        points: 4,
      },
    ]),
    explanation:
      "Kepekaan sosial budaya mencakup keterlibatan aktif dan tulus dalam kehidupan bermasyarakat agar ASN menjadi teladan perekat sosial.",
  },
  {
    code: "TKP-062",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di ruang kerja Anda, seorang rekan kerja sedang menjalankan ibadah puasa di hari biasa sementara rekan lainnya makan siang di ruang rapat bersama. Sikap saling menghargai yang paling tepat Anda tunjukkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Melarang rekan lain makan di mana pun di area kantor demi menghormati satu orang yang berpuasa.",
        points: 2,
      },
      {
        key: "B",
        text: "Menjaga tenggang rasa secara wajar seperti makan di ruang makan/pantry yang semestinya tanpa berlebihan, sambil tetap menjaga suasana kerja hangat dan saling menghormati.",
        points: 5,
      },
      {
        key: "C",
        text: "Sengaja menawarkan makanan berulang kali kepada rekan yang berpuasa sebagai bahan candaan.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta rekan yang berpuasa pindah ke ruangan lain selama jam makan siang.",
        points: 3,
      },
      {
        key: "E",
        text: "Bersikap biasa saja dan tetap makan di meja kerja sendiri seperti hari-hari lain.",
        points: 4,
      },
    ]),
    explanation:
      "Toleransi aktif diwujudkan melalui tenggang rasa yang natural dan proporsional tanpa memaksakan kehendak kepada pihak mana pun.",
  },
  {
    code: "TKP-063",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda diminta menyiapkan materi kampanye kesehatan ibu dan anak untuk masyarakat di wilayah pesisir yang sebagian besar warganya lebih fasih menggunakan bahasa daerah setempat dibandingkan bahasa resmi birokrasi yang kaku. Langkah terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap mencetak materi menggunakan istilah medis dan bahasa birokrasi baku agar sesuai standar pusat.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyusun materi dengan Bahasa Indonesia sederhana dilengkapi padanan bahasa daerah setempat serta ilustrasi kontekstual bekerja sama dengan kader kesehatan lokal.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyerahkan materi pusat apa adanya kepada kepala desa untuk diterjemahkan sendiri.",
        points: 3,
      },
      {
        key: "D",
        text: "Menggunakan Bahasa Indonesia yang lebih ringkas tanpa menambahkan konteks budaya lokal.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengganti kampanye tatap muka dengan unggahan teks panjang di situs web dinas.",
        points: 2,
      },
    ]),
    explanation:
      "Komunikasi publik yang berwawasan sosial budaya menyesuaikan bahasa dan simbol lokal agar pesan negara benar-benar dipahami dan dirasakan manfaatnya oleh masyarakat.",
  },
  {
    code: "TKP-064",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Saat makan bersama tim yang anggotanya berasal dari berbagai latar belakang agama dan preferensi diet, Anda bertugas memesan hidangan katering rapat. Sikap inklusif yang tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memesan menu favorit mayoritas saja tanpa menanyakan pantangan makanan peserta lain.",
        points: 2,
      },
      {
        key: "B",
        text: "Memastikan seluruh hidangan memenuhi standar halal serta menanyakan sejak awal apakah ada peserta yang memiliki pantangan keyakinan atau alergi tertentu untuk disediakan opsi yang aman.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyuruh masing-masing peserta membawa bekal sendiri agar tidak repot.",
        points: 1,
      },
      {
        key: "D",
        text: "Memesan makanan ringan umum saja dan meniadakan makan siang rapat.",
        points: 3,
      },
      {
        key: "E",
        text: "Memesan dua pilihan lauk standar tanpa menanyakan alergi atau pantangan khusus.",
        points: 4,
      },
    ]),
    explanation:
      "Kepekaan terhadap kebutuhan keyakinan dan kesehatan rekan kerja menunjukkan penghormatan nyata terhadap keberagaman dalam detail keseharian.",
  },
  {
    code: "TKP-065",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di kantor Anda, seorang rekan kerja memiliki logat daerah yang kental saat mempresentasikan laporan di rapat, sehingga beberapa rekan lain sempat berbisik menirukan logatnya. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut tersenyum karena menganggap hal itu sekadar hiburan ringan di tengah rapat.",
        points: 1,
      },
      {
        key: "B",
        text: "Tetap menyimak isi presentasi dengan serius, mengapresiasi substansi paparannya, dan mengingatkan rekan yang berbisik secara santun setelah rapat bahwa keberagaman logat adalah kekayaan bangsa.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyarankan pembicara agar berlatih menghilangkan logat daerahnya sebelum presentasi berikutnya.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengabaikan bisikan mereka dan fokus mencatat materi presentasi.",
        points: 4,
      },
      {
        key: "E",
        text: "Menatap tajam rekan yang berbisik tanpa pernah membicarakannya lagi.",
        points: 3,
      },
    ]),
    explanation:
      "Menghormati keberagaman logat dan latar budaya rekan kerja sekaligus berani meluruskan ejekan secara santun menciptakan lingkungan kerja yang inklusif dan bermartabat.",
  },
  {
    code: "TKP-066",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Pemerintah daerah berencana membangun embung air di lahan desa yang berdekatan dengan situs mata air yang dikeramatkan secara turun-temurun oleh masyarakat setempat. Sebagai anggota tim perencana lapangan, pendekatan sosial budaya yang paling bijak adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap membangun tepat di titik mata air tersebut karena secara teknis paling hemat biaya.",
        points: 1,
      },
      {
        key: "B",
        text: "Melibatkan tokoh adat dan warga dalam pemetaan lokasi sejak tahap desain agar pembangunan embung tetap optimal secara teknis sekaligus menjaga kelestarian situs budaya setempat.",
        points: 5,
      },
      {
        key: "C",
        text: "Memberikan kompensasi uang tunai agar warga bersedia situsnya dibongkar.",
        points: 2,
      },
      {
        key: "D",
        text: "Memindahkan proyek ke kecamatan lain tanpa berdialog terlebih dahulu dengan warga desa tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengadakan sosialisasi satu arah setelah gambar desain proyek selesai ditetapkan.",
        points: 4,
      },
    ]),
    explanation:
      "Pembangunan berkelanjutan menyelaraskan tujuan teknis dengan kearifan lokal melalui partisipasi warga sejak tahap perencanaan awal.",
  },
  {
    code: "TKP-067",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Dalam kegiatan orientasi pegawai baru yang berasal dari berbagai provinsi di Indonesia, Anda melihat para peserta cenderung mengelompok hanya dengan rekan sesama daerah asal. Sebagai panitia pendamping, langkah Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena wajar setiap orang lebih nyaman bersama teman sedaerah.",
        points: 2,
      },
      {
        key: "B",
        text: "Merancang pembagian kelompok proyek dan permainan kolaboratif secara lintas daerah agar peserta saling mengenal budaya dan membangun persaudaraan kebangsaan.",
        points: 5,
      },
      {
        key: "C",
        text: "Melarang peserta berbicara dengan rekan sesama daerah asal selama masa orientasi.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengimbau secara lisan di pembukaan agar peserta mau berkenalan dengan daerah lain.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengacak tempat duduk hanya pada hari terakhir penutupan orientasi.",
        points: 3,
      },
    ]),
    explanation:
      "Mendesain interaksi kolaboratif lintas daerah secara alamiah memecah eksklusivisme kedaerahan dan memperkuat kohesi nasional antarcalon ASN.",
  },
];
