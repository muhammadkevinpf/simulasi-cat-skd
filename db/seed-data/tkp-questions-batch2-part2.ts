import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Batch 2 TKP Bagian 2 (TKP-068 s.d. TKP-090):
 * Adaptasi terhadap Perkembangan TIK Pembaruan 2026 (8),
 * Profesionalisme (8), Anti-Radikalisme (7)
 */
export const TKP_QUESTIONS_BATCH_2_PART_2: SeedQuestion[] = [
  // -------------------- ADAPTASI TIK 2026 (TKP-068 s.d. TKP-075) --------------------
  {
    code: "TKP-068",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda mulai menerapkan tanda tangan elektronik (TTE) tersertifikasi dan sistem arsip tanpa kertas (paperless). Namun, beberapa unit masih sering mencetak ulang seluruh dokumen yang sudah ditandatangani secara digital hanya untuk disimpan di lemari fisik. Sikap adaptif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut mencetak seluruh dokumen digital karena khawatir file elektronik suatu saat hilang.",
        points: 2,
      },
      {
        key: "B",
        text: "Menerapkan alur kerja paperless secara konsisten dengan pencadangan (backup) resmi terenkripsi, serta mengedukasi rekan mengenai kekuatan hukum TTE dan efisiensi anggaran kertas.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyembunyikan mesin printer kantor tanpa koordinasi agar rekan terpaksa berhenti mencetak.",
        points: 1,
      },
      {
        key: "D",
        text: "Menjalankan paperless untuk dokumen pribadi saya saja tanpa mengingatkan unit lain.",
        points: 4,
      },
      {
        key: "E",
        text: "Mencetak sebagian dokumen penting saja sebagai cadangan pribadi di laci meja.",
        points: 3,
      },
    ]),
    explanation:
      "Adaptasi TIK menuntut perubahan pola pikir kerja dari fisik ke digital secara menyeluruh, disertai edukasi keabsahan hukum TTE dan tata kelola pencadangan yang aman.",
  },
  {
    code: "TKP-069",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Saat menggunakan layanan AI daring publik untuk merangkum dokumen, seorang rekan kerja hendak mengunggah berkas berisi data identitas lengkap (NIK, alamat, dan riwayat medis) penerima bantuan sosial ke platform AI gratisan tersebut agar cepat dirangkum. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena AI sangat membantu mempercepat pekerjaan tim.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera mengingatkan risiko kebocoran data pribadi (UU PDP), menyarankan anonimisasi data terlebih dahulu atau menggunakan perangkat lunak internal resmi yang aman.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyuruhnya menghapus riwayat obrolan AI setelah selesai merangkum.",
        points: 2,
      },
      {
        key: "D",
        text: "Memintanya hanya mengunggah separuh data warga saja agar risikonya lebih kecil.",
        points: 3,
      },
      {
        key: "E",
        text: "Melarangnya memakai AI tanpa memberikan alternatif cara merangkum data yang aman.",
        points: 4,
      },
    ]),
    explanation:
      "Pemanfaatan AI di sektor publik wajib mematuhi prinsip pelindungan data pribadi (data privacy) dan keamanan informasi negara—tidak pernah mengunggah PII sensitif ke layanan publik tak terkelola.",
  },
  {
    code: "TKP-070",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda menyadari aplikasi layanan daerah yang baru dirilis memiliki alur pengisian yang membingungkan dan sering mengalami galat (bug) pada tombol unggah berkas di ponsel layar kecil. Sebagai pegawai operasional yang merasakan langsung kendalanya, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengeluh di grup tidak resmi bahwa aplikasi buatan tim IT buruk kualitasnya.",
        points: 1,
      },
      {
        key: "B",
        text: "Mendokumentasikan langkah reproduksi bug lengkap dengan tangkapan layar dan saran perbaikan alur pengguna, lalu melaporkannya secara konstruktif kepada tim pengembang melalui kanal resmi.",
        points: 5,
      },
      {
        key: "C",
        text: "Kembali menggunakan formulir kertas secara diam-diam tanpa melapor.",
        points: 2,
      },
      {
        key: "D",
        text: "Melaporkan singkat secara lisan kepada atasan bahwa aplikasi sering error.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu warga melapor sendiri melalui ulasan di toko aplikasi.",
        points: 3,
      },
    ]),
    explanation:
      "Adaptasi TIK yang matang ditunjukkan dengan umpan balik teknis yang terstruktur dan kolaboratif kepada tim pengembang demi penyempurnaan sistem layanan publik.",
  },
  {
    code: "TKP-071",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda menemukan celah keamanan kecil berupa halaman dasbor internal yang masih bisa diakses tanpa login apabila alamat URL-nya diketik langsung. Langkah paling tepat dan bertanggung jawab adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membagikan tautan tersebut di media sosial agar tim IT segera merasa malu dan memperbaikinya.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera melaporkan temuan tersebut secara tertutup dan rinci kepada tim CSIRT/keamanan siber instansi tanpa menyebarluaskannya atau menyalahgunakan aksesnya.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikannya karena bukan tugas pokok saya memeriksa keamanan situs web.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyimpan tautan tersebut di bookmark pribadi agar lebih cepat membuka dasbor tanpa login.",
        points: 3,
      },
      {
        key: "E",
        text: "Memberi tahu rekan satu ruangan agar berhati-hati, namun tidak melapor ke tim IT.",
        points: 4,
      },
    ]),
    explanation:
      "Responsible disclosure (pelaporan kerentanan secara tertutup ke tim keamanan siber/CSIRT) melindungi aset digital negara dari eksploitasi pihak tidak bertanggung jawab.",
  },
  {
    code: "TKP-072",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda mewajibkan integrasi data kinerja ke portal Satu Data Indonesia menggunakan standar metadata baku. Namun unit Anda masih menyimpan data dalam format dokumen PDF hasil pindaian gambar sehingga tidak terbaca mesin. Langkah adaptif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap mengunggah file PDF pindaian tersebut asalkan kewajiban unggah terpenuhi.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengonversi pencatatan data ke format terstruktur terbuka (CSV/JSON/Excel baku sesuai metadata Satu Data), memvalidasi kualitas datanya, dan memperbarui SOP input unit ke depannya.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak integrasi dengan alasan mengubah format lama terlalu merepotkan.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta tim pusat saja yang mengetik ulang data dari PDF pindaian kami.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengubah hanya data bulan berjalan ke format terstruktur dan membiarkan data sebelumnya.",
        points: 4,
      },
    ]),
    explanation:
      "Interoperabilitas Satu Data Indonesia membutuhkan data terstruktur (machine-readable) sesuai standar metadata agar analisis kebijakan nasional berjalan akurat.",
  },
  {
    code: "TKP-073",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Saat bekerja di luar kantor (dinas luar), Anda perlu mengakses sistem informasi internal instansi yang memuat dokumen penting, sementara jaringan yang tersedia di ruang tunggu bandara hanyalah Wi-Fi publik gratis tanpa kata sandi. Sikap keamanan digital yang tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung masuk ke sistem internal memakai Wi-Fi publik tersebut agar hemat kuota ponsel.",
        points: 1,
      },
      {
        key: "B",
        text: "Menggunakan koneksi tethering seluler pribadi yang aman serta VPN resmi instansi dengan autentikasi multifaktor (MFA), dan memastikan layar perangkat tidak mudah diintip orang sekitar.",
        points: 5,
      },
      {
        key: "C",
        text: "Memakai Wi-Fi publik tetapi langsung mengganti kata sandi setelah sampai di hotel.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta rekan di kantor membukakan sistem lalu mengirim tangkapan layarnya lewat pesan instan.",
        points: 3,
      },
      {
        key: "E",
        text: "Menunda pekerjaan hingga tiba di jaringan aman tanpa menyiapkan solusi akses aman resmi.",
        points: 4,
      },
    ]),
    explanation:
      "Wi-Fi publik rentan penyadapan (man-in-the-middle). Menggunakan tethering seluler, VPN resmi, MFA, dan privasi layar merupakan standar kerja mobile ASN modern.",
  },
  {
    code: "TKP-074",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Untuk mengurangi antrean pertanyaan berulang dari masyarakat mengenai syarat layanan, atasan meminta ide pemanfaatan teknologi yang hemat biaya namun berdampak luas. Usulan paling tepat yang Anda sampaikan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membuat brosur cetak dalam jumlah besar untuk dibagikan di persimpangan jalan.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengembangkan halaman FAQ interaktif dan asisten obrolan otomatis (chatbot) terverifikasi pada kanal resmi instansi yang tetap menyediakan eskalasi ke petugas manusia untuk kasus kompleks.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghapus nomor telepon layanan agar warga membaca peraturan perundang-undangan sendiri.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengunggah file dokumen peraturan setebal 100 halaman di situs web kantor.",
        points: 3,
      },
      {
        key: "E",
        text: "Membuat satu poster statis daftar syarat untuk dipajang di media sosial kantor.",
        points: 4,
      },
    ]),
    explanation:
      "Kombinasi otomasi (FAQ/chatbot terverifikasi) dengan opsi eskalasi ke petugas manusia memberikan efisiensi 24/7 sekaligus tetap humanis untuk kasus khusus.",
  },
  {
    code: "TKP-075",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Sebuah aplikasi kolaborasi proyek berbasis cloud yang baru diperkenalkan kantor memiliki banyak fitur baru yang belum Anda kuasai. Jadwal pelatihan internal baru akan digelar dua bulan lagi. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tidak menyentuh aplikasi tersebut sama sekali sampai pelatihan resmi dimulai.",
        points: 2,
      },
      {
        key: "B",
        text: "Berinisiatif belajar mandiri melalui dokumentasi resmi dan video tutorial kredibel, mempraktikkannya pada proyek uji coba, serta berbagi tips penggunaan dengan rekan tim.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengeluhkan kebijakan kantor karena meluncurkan aplikasi sebelum mengadakan pelatihan.",
        points: 1,
      },
      {
        key: "D",
        text: "Mempelajari fitur dasar sekadar untuk mengisi daftar tugas saya saja.",
        points: 4,
      },
      {
        key: "E",
        text: "Meminta rekan yang sudah mahir mengerjakan bagian yang memerlukan aplikasi tersebut.",
        points: 3,
      },
    ]),
    explanation:
      "Kemandirian belajar (self-directed learning) dan budaya berbagi pengetahuan merupakan indikator utama ASN yang adaptif terhadap perkembangan TIK.",
  },

  // -------------------- PROFESIONALISME (TKP-076 s.d. TKP-083) --------------------
  {
    code: "TKP-076",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda diminta menyelesaikan analisis data strategis dalam waktu dua hari. Di tengah pengerjaan, seorang rekan mengajak Anda keluar kantor lebih awal untuk urusan pribadi karena menurutnya atasan sedang dinas luar kota dan tidak mengawasi. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut keluar kantor karena pekerjaan masih bisa dikerjakan tergesa-gesa besok malam.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak ajakan tersebut secara santun, tetap menjaga disiplin jam kerja dan fokus menuntaskan analisis berkualitas meskipun tidak sedang diawasi langsung.",
        points: 5,
      },
      {
        key: "C",
        text: "Ikut keluar sebentar selama satu jam lalu kembali ke kantor sebelum jam pulang.",
        points: 2,
      },
      {
        key: "D",
        text: "Menolak dengan alasan sedang banyak pekerjaan kali ini, namun lain kali bisa ikut.",
        points: 3,
      },
      {
        key: "E",
        text: "Tetap di kantor menyelesaikan pekerjaan saya dengan agak kesal terhadap rekan tersebut.",
        points: 4,
      },
    ]),
    explanation:
      "Integritas dan profesionalisme sejati diuji ketika tidak ada pengawasan langsung—tetap disiplin dan berkomitmen penuh pada amanah tugas.",
  },
  {
    code: "TKP-077",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Menjelang evaluasi akhir tahun, atasan memberikan catatan umpan balik bahwa gaya penulisan laporan analisis Anda masih terlalu berbelit-belit sehingga sulit segera dipahami pengambil keputusan. Respons profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Merasa tersinggung karena atasan tidak menghargai ketebalan laporan yang saya buat.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerima masukan dengan terbuka, meminta contoh format ringkasan eksekutif yang diharapkan, dan langsung berlatih menyusun laporan yang ringkas, terstruktur, dan berbasis poin keputusan.",
        points: 5,
      },
      {
        key: "C",
        text: "Mempertahankan gaya lama karena merasa tulisan panjang menunjukkan kedalaman analisis.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengucapkan terima kasih namun belum berniat mengubah gaya penulisan pada laporan berikutnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Memperpendek jumlah halaman laporan berikutnya tanpa memperbaiki struktur argumennya.",
        points: 4,
      },
    ]),
    explanation:
      "Pola pikir bertumbuh (growth mindset) menerima kritik kinerja sebagai bahan perbaikan kualitas keluaran kerja secara konkret.",
  },
  {
    code: "TKP-078",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Saat menyusun kajian kebijakan publik, hasil data objektif di lapangan menunjukkan bahwa sebuah program lama yang cukup populer sebenarnya kurang efektif mencapai target. Beberapa pihak menyarankan agar data diperhalus supaya laporan terlihat bagus. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengubah angka di grafik agar program lama terlihat tetap berhasil.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyajikan temuan data secara jujur, objektif, dan proporsional disertai analisis akar masalah serta rekomendasi perbaikan program yang konstruktif.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghilangkan bagian indikator yang nilainya rendah dari laporan akhir.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyajikan data mentah apa adanya tanpa memberi konteks maupun rekomendasi solusi.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunda penerbitan hasil kajian sampai masa kepemimpinan berganti.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme analis kebijakan berdiri di atas kejujuran ilmiah (objektivitas data) yang dipadukan dengan rekomendasi perbaikan yang solutif bagi pimpinan.",
  },
  {
    code: "TKP-079",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda menerima undangan rapat penting lintas unit pada pukul 09.00 WIB, namun pada pagi itu terjadi kemacetan luar biasa akibat kecelakaan di jalur utama menuju kantor sehingga Anda diperkirakan terlambat 15 menit. Langkah profesional yang harus Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tidak memberi kabar apa pun dan langsung masuk ruang rapat begitu tiba.",
        points: 2,
      },
      {
        key: "B",
        text: "Segera menginformasikan keterlambatan secara jujur beserta estimasi waktu tiba kepada pimpinan rapat sebelum pukul 09.00, mengirimkan bahan paparan lebih dulu jika diperlukan, dan meminta maaf singkat saat hadir.",
        points: 5,
      },
      {
        key: "C",
        text: "Memutuskan tidak menghadiri rapat sama sekali karena sudah terlanjur terlambat.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengabarkan bahwa saya sedang kurang sehat agar tidak dianggap tidak disiplin waktu.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengirim pesan singkat kepada teman satu tim bahwa saya terjebak macet.",
        points: 4,
      },
    ]),
    explanation:
      "Komunikasi proaktif, kejujuran, dan memastikan jalannya rapat tidak terganggu (mengirim bahan terlebih dahulu) adalah etika kerja profesional saat menghadapi kendala tak terduga.",
  },
  {
    code: "TKP-080",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda mengetahui bahwa rekan kerja yang paling dekat dengan Anda sering melanggar prosedur standar keselamatan data karena terburu-buru mengejar target. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menutupinya karena ia adalah sahabat baik saya di kantor.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengingatkannya secara pribadi dengan tulus namun tegas tentang risiko pelanggaran prosedur, membantu mencari cara kerja yang cepat sekaligus patuh SOP, dan melapor sesuai mekanisme jika pelanggaran berulang membahayakan instansi.",
        points: 5,
      },
      {
        key: "C",
        text: "Membicarakan kesalahannya dengan rekan-rekan lain di ruang istirahat.",
        points: 2,
      },
      {
        key: "D",
        text: "Menegurnya sekali secara singkat lalu tidak peduli lagi jika ia mengulanginya.",
        points: 4,
      },
      {
        key: "E",
        text: "Membiarkannya agar suatu saat ia belajar sendiri jika terjadi masalah.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme menempatkan kepentingan organisasi dan kepatuhan prosedur di atas rasa sungkan pertemanan, dilakukan secara beradab dan solutif.",
  },
  {
    code: "TKP-081",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Menjelang masa pemilihan kepala daerah, Anda diminta oleh seorang kenalan yang menjadi tim sukses salah satu pasangan calon untuk membantu menyebarkan poster kampanye di status media sosial pribadi Anda yang diikuti banyak warga setempat. Sikap Anda sebagai ASN adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membantu mengunggahnya sebentar lalu menghapusnya keesokan hari.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara tegas namun santun dengan menjelaskan kewajiban netralitas ASN sesuai peraturan perundang-undangan serta tetap menjaga hubungan sosial secara profesional.",
        points: 5,
      },
      {
        key: "C",
        text: "Membuat akun media sosial anonim baru agar tetap bisa ikut berkampanye.",
        points: 2,
      },
      {
        key: "D",
        text: "Tidak membalas pesannya sama sekali dan memblokir nomornya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menolak singkat dengan alasan sedang tidak aktif di media sosial.",
        points: 4,
      },
    ]),
    explanation:
      "Netralitas ASN adalah prinsip profesionalisme mutlak yang harus dikomunikasikan secara jelas, tegas, dan berintegritas tanpa menyiasati aturan.",
  },
  {
    code: "TKP-082",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Perubahan kebijakan nasional secara mendadak mengharuskan rencana kerja triwulan yang sudah Anda susun dengan susah payah selama dua minggu harus disesuaikan ulang dalam waktu singkat. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak melakukan revisi karena dokumen awal sudah menghabiskan banyak tenaga.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyikapi perubahan dengan tenang dan fleksibel, memetakan bagian rencana lama yang masih relevan untuk dipakai ulang, serta segera menyelaraskan target sesuai kebijakan terbaru.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengerjakan revisi dengan asal-asalan sebagai bentuk kekecewaan terhadap perubahan mendadak.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengeluh berkepanjangan kepada rekan kerja sebelum akhirnya mulai merevisi.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyusun ulang seluruh dokumen dari nol tanpa memanfaatkan data yang sudah terkumpul.",
        points: 4,
      },
    ]),
    explanation:
      "Ketangguhan dan kelincahan (agility) dalam menghadapi perubahan regulasi merupakan ciri ASN profesional yang mampu bekerja efektif dan efisien.",
  },
  {
    code: "TKP-083",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda akan menjalani cuti tahunan selama lima hari kerja pekan depan, sementara ada beberapa berkas proses berjalan yang berada di bawah tanggung jawab Anda. Langkah serah terima profesional yang tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung berangkat cuti dan mematikan telepon karena cuti adalah hak penuh pegawai.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyelesaikan pekerjaan mendesak sebelum cuti, menyusun daftar serah terima (handover) status berkas secara rapi, dan berkoordinasi dengan rekan pengganti serta atasan sebelum berangkat.",
        points: 5,
      },
      {
        key: "C",
        text: "Menitipkan berkas di meja rekan sebelah pada sore hari terakhir tanpa penjelasan rinci.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunda semua berkas tersebut hingga saya kembali masuk kantor minggu depan.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengirim pesan singkat kepada rekan satu tim tentang daftar tugas saya saat sudah dalam perjalanan.",
        points: 4,
      },
    ]),
    explanation:
      "Handover terstruktur sebelum cuti menjamin kesinambungan pelayanan publik dan mencerminkan rasa tanggung jawab tinggi seorang ASN.",
  },

  // -------------------- ANTI-RADIKALISME (TKP-084 s.d. TKP-090) --------------------
  {
    code: "TKP-084",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Dalam proses seleksi wawancara calon pegawai kontrak di unit Anda, salah satu pelamar memiliki nilai teknis sangat tinggi tetapi secara terbuka menyatakan tidak bersedia menghormati simbol negara dan menolak bekerja sama dengan rekan dari keyakinan berbeda. Sikap Anda sebagai pewawancara adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap meluluskannya karena kemampuan teknis jauh lebih penting daripada wawasan kebangsaan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menggali klarifikasi secara objektif, mencatat sikap intoleran dan penolakan terhadap ideologi negara tersebut sebagai ketidakmemenuhan syarat integritas kebangsaan sesuai pedoman seleksi.",
        points: 5,
      },
      {
        key: "C",
        text: "Memarahinya di ruang wawancara lalu langsung mengusirnya keluar.",
        points: 2,
      },
      {
        key: "D",
        text: "Meluluskannya dengan catatan khusus agar ditempatkan di ruang kerja terpisah sendirian.",
        points: 3,
      },
      {
        key: "E",
        text: "Memberinya nilai rata-rata saja agar penilaian akhirnya ditentukan pewawancara lain.",
        points: 4,
      },
    ]),
    explanation:
      "Kesetiaan pada Pancasila, UUD 1945, NKRI, serta sikap inklusif tanpa diskriminasi merupakan prasyarat mutlak aparatur negara yang tidak bisa ditawar oleh skor teknis semata.",
  },
  {
    code: "TKP-085",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di media sosial, beredar seruan penggalangan dana berkedok bantuan kemanusiaan yang setelah Anda telusuri ternyata dikelola oleh organisasi terlarang yang terafiliasi dengan jaringan ekstremisme kekerasan. Rekan kerja Anda berniat ikut menyumbang dan mengajak pegawai lain. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut menyumbang sedikit saja agar dianggap peduli terhadap isu kemanusiaan.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengingatkan rekan kerja secara santun dengan menunjukkan fakta kredibel mengenai afiliasi terlarang lembaga tersebut, serta mengarahkan niat baik berdonasi melalui lembaga kemanusiaan resmi dan terdaftar negara.",
        points: 5,
      },
      {
        key: "C",
        text: "Tidak ikut menyumbang namun membiarkan rekan-rekan lain berdonasi sesuai keinginannya.",
        points: 3,
      },
      {
        key: "D",
        text: "Langsung menuduh rekan kerja saya sebagai simpatisan radikal di depan seluruh pegawai.",
        points: 2,
      },
      {
        key: "E",
        text: "Menolak ajakan donasi dengan alasan sudah menyumbang di tempat lain.",
        points: 4,
      },
    ]),
    explanation:
      "Pendanaan ekstremisme kerap menyamar melalui aksi filantropi. Mengedukasi rekan dengan fakta tanpa menghakimi serta mengarahkan ke lembaga resmi yang akuntabel adalah pencegahan radikalisme yang efektif.",
  },
  {
    code: "TKP-086",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda mendapati sebuah ruangan fasilitas umum di kantor kerap digunakan pada jam istirahat untuk diskusi tertutup oleh sekelompok kecil orang luar yang tidak dikenal dan membawa selebaran bernada memusuhi sistem demokrasi Indonesia. Langkah tepat Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena bukan tugas saya mengawasi pemakaian ruang rapat.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengonfirmasi izin pemakaian ruangan kepada bagian umum/keamanan kantor, melaporkan temuan selebaran secara objektif kepada pimpinan/unit pengawasan internal agar ditangani sesuai prosedur keamanan instansi.",
        points: 5,
      },
      {
        key: "C",
        text: "Membubarkan sendiri secara paksa dengan suara keras agar mereka segera pergi.",
        points: 2,
      },
      {
        key: "D",
        text: "Merekam diam-diam lalu menyebarkannya ke grup percakapan umum sebagai gosip kantor.",
        points: 3,
      },
      {
        key: "E",
        text: "Menanyakan langsung kepada satpam apakah orang-orang tersebut sudah mengisi buku tamu.",
        points: 4,
      },
    ]),
    explanation:
      "Deteksi dini penyusupan paham ekstrem di fasilitas negara harus ditempuh melalui verifikasi dan pelaporan terstruktur ke bagian umum, keamanan, dan pimpinan tanpa tindakan main hakim sendiri.",
  },
  {
    code: "TKP-087",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Salah seorang anggota keluarga jauh Anda mulai sering membagikan konten provokatif di grup keluarga besar yang mengkafirkan dan memusuhi kelompok warga negara lain serta menolak hidup berdampingan secara damai. Sikap bijak Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menghapusnya langsung dari grup dan memutus seluruh hubungan kekeluargaan.",
        points: 2,
      },
      {
        key: "B",
        text: "Menanggapi dengan sejuk, empatik, dan berbasis narasi moderasi serta persaudaraan kebangsaan, sekaligus mengajak dialog pribadi yang hangat agar ia kembali terbuka pada pandangan yang damai.",
        points: 5,
      },
      {
        key: "C",
        text: "Membalasnya dengan hinaan tajam agar seluruh anggota grup tahu ia salah besar.",
        points: 1,
      },
      {
        key: "D",
        text: "Membisukan notifikasi grup keluarga dan tidak pernah membukanya lagi.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengingatkan secara umum di grup agar grup keluarga dipakai untuk berbagi kabar baik saja.",
        points: 4,
      },
    ]),
    explanation:
      "Pencegahan radikalisme di lingkup keluarga membutuhkan pendekatan persuasif, empatik, dan kontra-narasi moderat agar individu tidak semakin terisolasi dan makin ekstrem.",
  },
  {
    code: "TKP-088",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Sebagai pembina kegiatan ekstrakurikuler atau mentor magang mahasiswa di instansi Anda, Anda melihat seorang mahasiswa magang sangat tertutup dan kerap mengutip situs web tidak terverifikasi yang mengagungkan aksi teror sebagai 'perjuangan suci'. Langkah tepat Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung memberhentikannya dari program magang tanpa penjelasan maupun pembinaan.",
        points: 2,
      },
      {
        key: "B",
        text: "Membangun komunikasi personal yang empatik untuk memahami latar belakangnya, memberikan pendampingan literasi kritis dan wawasan kebangsaan, serta berkoordinasi secara terukur dengan pihak kampus dan pimpinan instansi.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikan pandangannya selama pekerjaan teknis magangnya tetap selesai.",
        points: 1,
      },
      {
        key: "D",
        text: "Memperingatkan rekan magang lain agar tidak berteman dengannya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menegurnya secara pribadi agar tidak lagi membuka situs tersebut selama berada di kantor.",
        points: 4,
      },
    ]),
    explanation:
      "Penanganan gejala awal paparan ekstremisme pada generasi muda mengedepankan deteksi dini, dialog personal, literasi kritis, dan koordinasi lintas pihak (kampus/pimpinan) secara profesional.",
  },
  {
    code: "TKP-089",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di ruang publik muncul isu hoaks yang menuduh sekelompok warga pendatang merusak tempat ibadah setempat sehingga suasana mulai memanas dan hampir memicu aksi balasan massa. Sebagai ASN yang tinggal di wilayah tersebut, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut berkumpul di lokasi untuk menonton perkembangan situasi.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera memverifikasi fakta melalui aparat keamanan/tokoh setempat, membantu menyebarkan klarifikasi resmi untuk meredam emosi warga, serta mendorong penyelesaian hukum jika memang ada pelanggaran.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengunci pintu rumah dan meminta keluarga tidak berkomunikasi dengan tetangga mana pun.",
        points: 3,
      },
      {
        key: "D",
        text: "Ikut meneruskan informasi awal tersebut ke grup RT agar warga bersiap berjaga-jaga.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengimbau tetangga dekat agar tetap tenang dan menunggu berita resmi dari polisi.",
        points: 4,
      },
    ]),
    explanation:
      "Mencegah konflik horizontal akibat provokasi SARA menuntut cek fakta cepat, penyebaran klarifikasi resmi, dan kepercayaan pada penegakan hukum yang adil.",
  },
  {
    code: "TKP-090",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Kantor Anda ingin memperkuat ketahanan ideologi pegawai terhadap intoleransi dan radikalisme secara berkelanjutan, bukan sekadar seremonial setahun sekali. Program internal paling efektif yang dapat Anda usulkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Cukup menempelkan poster semboyan Bhinneka Tunggal Ika di setiap sudut lorong kantor.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengintegrasikan dialog kebangsaan lintas unit, pelatihan literasi digital anti-hoaks/ujar kebencian, kegiatan bakti sosial bersama lintas komunitas, serta mekanisme pelaporan dini yang aman dan adil.",
        points: 5,
      },
      {
        key: "C",
        text: "Memeriksa seluruh isi ponsel pribadi pegawai setiap hari Senin secara acak.",
        points: 1,
      },
      {
        key: "D",
        text: "Mewajibkan pegawai menghafalkan teks pidato kebangsaan dan menyetorkannya setahun sekali.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyelenggarakan seminar daring tentang wawasan kebangsaan setiap enam bulan sekali.",
        points: 4,
      },
    ]),
    explanation:
      "Ketahanan ideologi yang berkelanjutan dibangun melalui pembiasaan dialog, literasi digital, kolaborasi sosial nyata lintas latar belakang, dan tata kelola deteksi dini yang menghormati hukum.",
  },
];
