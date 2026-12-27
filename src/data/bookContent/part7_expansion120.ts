import type { BookPage } from '../../types/book';
import { BOOK_METADATA } from '../assets';

export const PART7_EXPANSION_120: BookPage[] = [
  // ============ GALERI FOTO HIDUP (Pages 101–108) ============
  {
    pageNumber: 101,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Negeri Iha Hidup',
    variant: 'chapter-opener',
    kicker: 'Galeri Visual Hidup',
    heading: 'Galeri Foto Dokumenter Negeri Iha',
    subtitle: 'Enam jendela foto beresolusi tinggi yang menghidupkan warna rempah, beningnya terumbu karang, kabut hutan sagu, serta kehangatan arsitektur adat Pulau Seram.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Ilustrasi cat air membantu pembaca menangkap struktur dan makna budaya secara tenang, sedangkan foto dokumenter menghadirkan denyut kehidupan yang nyata: kilau fuli merah buah pala, berkas sinar matahari yang menembus terumbu karang, dan tekstur kayu berukir pada balai musyawarah Baileo. Enam pelat foto berikut dirancang agar siswa seolah-olah sedang berdiri langsung di Negeri Iha.',
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Cara Menggunakan Galeri Foto di Kelas',
        body: 'Mintalah siswa mengamati setiap foto selama satu menit tanpa suara, lalu tanyakan tiga hal: “Apa yang paling menarik perhatianmu?”, “Tanda alam apa yang menunjukkan ekosistem sehat?”, dan “Aturan sasi mana yang menjaga keindahan tersebut?”',
      },
      {
        type: 'table',
        data: {
          caption: 'Indeks Enam Pelat Foto Hidup (Edisi 120 Halaman)',
          headers: ['Pelat', 'Judul Foto', 'Halaman', 'Kaitan Bab'],
          rows: [
            ['Foto 1', 'Panen Rempah: Cengkeh & Pala Matang', '102', 'Bab 3 · Sasi Darat'],
            ['Foto 2', 'Terumbu Karang & Kerang Lola Hidup', '103', 'Bab 4 · Sasi Laut'],
            ['Foto 3', 'Aliran Sungai Jernih di Hutan Sagu', '104', 'Bab 5 · Sasi Sungai'],
            ['Foto 4', 'Kerang Tahuri & Anyaman Janur Sasi', '105', 'Bab 6–7 · Simbol Adat'],
            ['Foto 5', 'Balai Musyawarah Baileo di Tepi Teluk', '106', 'Bab 6 · Kelembagaan'],
            ['Foto 6', 'Perahu Semang di Atas Taman Karang', '107', 'Bab 1 & 4 · Pesisir'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 102,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Cengkeh & Pala',
    variant: 'plate',
    kicker: 'Foto Dokumenter 1 · Sasi Darat',
    heading: 'Panen Rempah: Cengkeh & Pala Matang',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-clove',
        figureLabel: 'Foto 1',
        caption: 'Kuncup cengkeh kering dan buah pala matang yang terbelah memperlihatkan fuli merah cerah di atas tikar pandan.',
      },
      {
        type: 'paragraph',
        text: 'Warna kuning keemasan daging buah pala dan jalinan fuli merah tua hanya muncul ketika buah dibiarkan tumbuh penuh hingga waktunya tiba. Inilah buah nyata dari kesabaran warga selama masa Tutup Sasi Darat.',
      },
    ],
  },
  {
    pageNumber: 103,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Terumbu Karang & Lola',
    variant: 'plate',
    kicker: 'Foto Dokumenter 2 · Sasi Laut',
    heading: 'Terumbu Karang & Kerang Lola Hidup',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-coral',
        figureLabel: 'Foto 2',
        caption: 'Cahaya matahari menembus perairan bening Maluku menyinari cangkang lola (Trochus niloticus), terumbu karang sehat, dan ikan karang muda.',
      },
      {
        type: 'paragraph',
        text: 'Kejernihan air dan rapatnya koloni karang menunjukkan bahwa rantai ekologi pesisir bekerja seimbang. Saat lola diberi kesempatan dewasa, ia membersihkan alga dari permukaan karang sehingga ikan-ikan kecil memiliki rumah aman.',
      },
    ],
  },
  {
    pageNumber: 104,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Sungai & Hutan Sagu',
    variant: 'plate',
    kicker: 'Foto Dokumenter 3 · Sasi Sungai',
    heading: 'Aliran Sungai Jernih di Hutan Sagu',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-river',
        figureLabel: 'Foto 3',
        caption: 'Kabut pagi keemasan menyelimuti aliran sungai berair zamrud yang diapit rapatnya hutan sagu Pulau Seram.',
      },
      {
        type: 'paragraph',
        text: 'Tidak ada filter buatan yang mampu menandingi fungsi hutan sagu dan pepohonan tepian sungai. Setiap tetes air yang terjaga bening di sini menentukan kesehatan wudu warga sekaligus kecerahan karang di muara.',
      },
    ],
  },
  {
    pageNumber: 105,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Tahuri & Janur Sasi',
    variant: 'plate',
    kicker: 'Foto Dokumenter 4 · Komunikasi Adat',
    heading: 'Kerang Tahuri & Anyaman Janur Sasi',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-tahuri',
        figureLabel: 'Foto 4',
        caption: 'Cangkang kerang tahuri berpola alami berdampingan dengan simpul anyaman janur tanda sasi di atas meja kayu.',
      },
      {
        type: 'paragraph',
        text: 'Dua benda sederhana dari alam ini menjadi bahasa hukum adat Maluku yang sangat berwibawa: suara tahuri memanggil telinga warga untuk menyimak Titah Marinyo, sementara janur sasi mengingatkan mata dan nurani untuk menahan diri.',
      },
    ],
  },
  {
    pageNumber: 106,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Balai Baileo',
    variant: 'plate',
    kicker: 'Foto Dokumenter 5 · Kelembagaan Adat',
    heading: 'Balai Musyawarah Baileo di Tepi Teluk',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-baileo',
        figureLabel: 'Foto 5',
        caption: 'Arsitektur terbuka Baileo bertiang kayu ukir dan atap daun sagu di tepi laut tenang Pulau Seram pada waktu fajar.',
      },
      {
        type: 'paragraph',
        text: 'Bentuk Baileo yang terbuka tanpa dinding tertutup mencerminkan semangat keterbukaan musyawarah Saniri Negeri. Keputusan mengenai hutan dan laut dilahirkan bersama di bawah angin yang bebas mengalir.',
      },
    ],
  },
  {
    pageNumber: 107,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Perahu Semang & Pesisir',
    variant: 'plate',
    kicker: 'Foto Dokumenter 6 · Harmoni Bahari',
    heading: 'Perahu Semang di Atas Taman Karang',
    blocks: [
      {
        type: 'illustration',
        id: 'photo-canoe',
        figureLabel: 'Foto 6',
        caption: 'Perahu semang kayu meluncur tenang di atas perairan dangkal bening dengan hamparan karang sehat di bawahnya.',
      },
      {
        type: 'paragraph',
        text: 'Ketika nelayan melaut menggunakan cara yang ramah dan mematuhi jeda Sasi Laut, permukaan teluk tetap jernih seperti kaca—memperlihatkan kehidupan karang yang subur tepat di bawah cadik perahu.',
      },
    ],
  },
  {
    pageNumber: 108,
    part: 'lampiran',
    chapterCode: 'GALERI',
    chapterTitle: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    runningHeader: 'Galeri Foto · Lembar Amati Foto',
    variant: 'standard',
    kicker: 'Aktivitas Pengamatan Visual',
    heading: 'Lembar Amati Foto: Menjadi Peneliti Muda',
    blocks: [
      {
        type: 'paragraph',
        text: 'Pilih satu dari enam foto dokumenter di halaman 102–107 yang paling menginspirasimu, lalu lengkapilah catatan peneliti muda berikut ini.',
      },
      {
        type: 'worksheet',
        prompt: 'Nama Pengamat: ______________________   Foto Pilihan: Foto No. ____',
        fields: [
          '1. Warna, bentuk, dan benda alam apa saja yang paling jelas tampak pada foto tersebut?',
          '2. Menurutmu, apa yang akan terjadi pada pemandangan itu apabila tradisi sasi tidak lagi dijalankan?',
          '3. Tuliskan satu kalimat ajakan (caption media sosial) yang sopan untuk mengajak teman menjaga ekosistem tersebut!',
        ],
        lines: 6,
      },
    ],
  },

  // ============ BAB 11: AUGMENTED REALITY (AR) (Pages 109–114) ============
  {
    pageNumber: 109,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Augmented Reality (AR)',
    variant: 'chapter-opener',
    kicker: 'Bab 11',
    heading: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    subtitle: 'Memahami bagaimana teknologi AR menggabungkan animasi 3D prosesi adat Sasi dan suara Titah Marinyo langsung di atas halaman buku cetak.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Augmented Reality (AR)—atau dalam bahasa Indonesia disebut Realitas Tertambah—adalah teknologi yang mencampurkan benda digital (seperti objek 3D, video, atau teks) ke dalam dunia nyata secara langsung (real-time) melalui layar smartphone, tablet, atau kacamata khusus.',
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Apa Bedanya AR dengan VR?',
        body: 'Berbeda dengan Virtual Reality (VR) yang membawa pengguna masuk sepenuhnya ke dunia virtual (seperti memakai kacamata pekat yang menutup pandangan dari luar), AR tetap memperlihatkan lingkungan sekitar Anda, lalu menambahkan “lapisan” objek atau animasi 3D digital tepat di atasnya.',
      },
    ],
  },
  {
    pageNumber: 110,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Cara Kerja AR Sasi',
    variant: 'standard',
    kicker: '11.1 Mekanisme Kerja',
    heading: 'Tiga Langkah Cara Kerja AR pada Proyek Sasi Negeri Iha',
    blocks: [
      {
        type: 'list',
        ordered: true,
        title: 'Alur Pengalaman AR di Ruang Kelas',
        items: [
          'Arahkan Kamera: Siswa membuka Studio AR di aplikasi Sasi Interaktif lalu mengarahkan kamera smartphone atau tablet ke halaman Buku Panduan Cetak yang memuat gambar penanda.',
          'Layar Memproses: Aplikasi mengenali pola penanda (marker) yang tercetak pada buku, mengunci posisinya, dan menyelaraskan sudut kamera dengan pencahayaan ruang.',
          'Muncul Objek Digital: Di layar ponsel, muncul animasi 3D miniatur prosesi adat sasi, pohon kelapa bertanda janur, atau ekosistem terumbu karang lola yang berdiri di atas halaman buku fisik—lengkap dengan suara gema tahuri dan lisan Titah Marinyo.',
        ],
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 11.1 Perbandingan Singkat AR, VR, dan Buku Cetak Biasa',
          headers: ['Aspek', 'Buku Cetak Biasa', 'Augmented Reality (AR)', 'Virtual Reality (VR)'],
          rows: [
            ['Dunia Nyata', 'Terlihat penuh.', 'Tetap terlihat penuh + lapisan 3D.', 'Tertutup headset sepenuhnya.'],
            ['Perangkat', 'Buku fisik saja.', 'Smartphone / tablet berkamera.', 'Headset VR khusus.'],
            ['Cocok di Kelas?', 'Sangat mudah.', 'Sangat praktis untuk kelompok siswa.', 'Membutuhkan alat & ruang khusus.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 111,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Marker AR 1 Prosesi Adat',
    variant: 'standard',
    kicker: '11.2 Lembar Marker AR · 01',
    heading: 'Marker AR: Miniatur 3D Prosesi Adat & Baileo',
    blocks: [
      {
        type: 'paragraph',
        text: 'Arahkan kamera Studio AR di aplikasi Sasi Interaktif ke kotak kode QR di bawah ini untuk memunculkan miniatur 3D Baileo Negeri Iha, para pemangku adat, tanda janur, dan gelombang suara Titah Marinyo.',
      },
      {
        type: 'qr',
        data: {
          code: 'SI-AR-BAILEO',
          title: 'Marker AR 01 · Prosesi Adat & Titah Marinyo',
          description: 'Miniatur 3D Baileo kayu berukir, pemangku adat, dan gema tahuri bersuara.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Buka tab AR 3D di aplikasi → pilih miniatur Prosesi Adat & Baileo → aktifkan Mode Kamera Nyata atau Meja Buku Virtual → tekan Putar Tahuri & Titah.',
        },
      },
      {
        type: 'illustration',
        id: 'ceremony',
        figureLabel: 'Referensi Visual AR 01',
        caption: 'Suasana musyawarah yang menjadi acuan pembentukan miniatur 3D Baileo dan prosesi adat.',
      },
    ],
  },
  {
    pageNumber: 112,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Marker AR 2 & 3',
    variant: 'standard',
    kicker: '11.2 Lembar Marker AR · 02 & 03',
    heading: 'Marker AR: Tanda Sasi Janur & Terumbu Karang Lola',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dua penanda berikut memanggil miniatur 3D interaktif yang dapat diputar 360 derajat untuk mengamati lilitan janur kelapa dan kehidupan karang bawah laut Negeri Iha.',
      },
      {
        type: 'qr',
        data: {
          code: 'SI-AR-JANUR',
          title: 'Marker AR 02 · Tanda Sasi & Kebun Rempah',
          description: 'Model 3D batang kelapa berlilit janur, pohon pala matang berfuli merah, dan cengkeh.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Putar dan amati detail ikatan janur alami serta daun palma yang bergoyang tertiup angin.',
        },
      },
      {
        type: 'qr',
        data: {
          code: 'SI-AR-LAUT',
          title: 'Marker AR 03 · Terumbu Karang & Kerang Lola',
          description: 'Model 3D karang bercabang, kerang lola berputar, teripang, dan ikan karang berenang.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Amati bagaimana kawanan ikan berenang mengelilingi karang sehat di bawah perahu semang.',
        },
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Mode Meja Buku Virtual (Tanpa Kamera)',
        body: 'Apabila perangkat belajar tidak memiliki izin kamera, Studio AR tetap dapat dibuka melalui Mode Meja Buku Virtual yang menampilkan permukaan buku cetak dengan pencahayaan siang alami.',
      },
    ],
  },
  {
    pageNumber: 113,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Marker AR 4 Sungai Sagu',
    variant: 'standard',
    kicker: '11.2 Lembar Marker AR · 04',
    heading: 'Marker AR: Hutan Sagu & Aliran Sungai Jernih',
    blocks: [
      {
        type: 'qr',
        data: {
          code: 'SI-AR-SUNGAI',
          title: 'Marker AR 04 · Hutan Sagu & Sungai Jernih',
          description: 'Miniatur 3D rumpun sagu, batu sungai vulkanik, air zamrud mengalir, dan ikan tawar.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Cocokkan model 3D dengan foto dokumenter halaman 104 untuk menjelaskan konsep penyaring air alami.',
        },
      },
      {
        type: 'list',
        title: 'Tips Pencahayaan & Keamanan Menggunakan AR',
        items: [
          'Gunakan cahaya ruangan yang cukup merata agar kamera cepat mengenali permukaan buku.',
          'Letakkan buku panduan di atas meja datar dan hindari bayangan tangan menutupi penanda.',
          'Jaga jarak layar sekitar 25–40 cm dari buku agar seluruh miniatur 3D tampak proporsional.',
          'Selalu dampingi siswa saat berdiri atau bergerak memegang ponsel selama sesi kamera aktif.',
        ],
      },
    ],
  },
  {
    pageNumber: 114,
    part: 'fiqh-digital',
    chapterCode: 'BAB 11',
    chapterTitle: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    runningHeader: 'Bab 11 · Lembar Eksperimen AR',
    variant: 'standard',
    kicker: '11.3 Aktivitas Praktik',
    heading: 'Laporan Mini: Pengalaman AR Pertamaku',
    blocks: [
      {
        type: 'worksheet',
        prompt: 'Setelah mencoba Studio AR 3D di aplikasi Sasi Interaktif, tuliskan pengamatanmu:',
        fields: [
          '1. Miniatur 3D manakah yang paling membantumu memahami isi buku (Baileo, Janur, Laut, atau Sungai)? Mengapa?',
          '2. Bagian detail apa yang baru kamu sadari setelah memutar objek 3D tersebut?',
          '3. Menurutmu, bagaimana cara paling sopan menjelaskan perbedaan AR dan VR kepada teman yang belum pernah mencobanya?',
        ],
        lines: 6,
      },
    ],
  },

  // ============ BAB 12: PANDUAN GAME EDUKASI SASI (Pages 115–118) ============
  {
    pageNumber: 115,
    part: 'lampiran',
    chapterCode: 'BAB 12',
    chapterTitle: 'Panduan Game Edukasi “Sasi Interaktif”',
    runningHeader: 'Bab 12 · Game Edukasi Sasi',
    variant: 'chapter-opener',
    kicker: 'Bab 12',
    heading: 'Panduan Game Edukasi “Sasi Interaktif”',
    subtitle: 'Belajar hukum adat, konservasi, dan Fiqh al-Bi’ah melalui tiga permainan hidup yang menantang ketangkasan, empati, dan penalaran ekologis.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Mengapa game edukasi efektif untuk mengenalkan tradisi sasi? Karena permainan memungkinkan siswa mencoba konsekuensi dari setiap pilihan secara aman. Dalam permainan, mereka segera merasakan apa jadinya jika memetik pala sebelum matang, membiarkan sampah plastik mengalir ke pantai, atau mengabaikan laporan Kewang.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 12.1 Tiga Mode Permainan dalam Aplikasi Sasi Interaktif',
          headers: ['Nama Game', 'Genre & Durasi', 'Nilai Utama yang Dilatih'],
          rows: [
            ['Patroli Kewang', 'Aksi konservasi · 60 detik + combo', 'Kepekaan membedakan Tutup vs Buka Sasi & kebersihan zona.'],
            ['Penjaga Sasi', 'Simulasi keputusan · 8 musim', 'Musyawarah, keseimbangan 4 ekosistem, & keadilan sosial.'],
            ['Kuis Cerdas Sasi', 'Evaluasi cepat · 12 soal', 'Pemahaman konsep adat, ekologi, & rujukan halaman buku.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 116,
    part: 'lampiran',
    chapterCode: 'BAB 12',
    chapterTitle: 'Panduan Game Edukasi “Sasi Interaktif”',
    runningHeader: 'Bab 12 · Panduan Patroli Kewang',
    variant: 'standard',
    kicker: '12.1 Mekanisme Game 1',
    heading: 'Patroli Kewang: Ketangkasan Menjaga Tutup & Buka Sasi',
    blocks: [
      {
        type: 'list',
        title: 'Cara Bermain & Sistem Skor Combo',
        items: [
          'Setiap 15 detik, musim berganti otomatis disertai gema tahuri antara TUTUP SASI dan BUKA SASI.',
          'Saat TUTUP SASI: pasang janur pada pala/kelapa/lola muda (+20), tegur pelanggar (+25), dan pungut sampah (+15).',
          'Saat BUKA SASI: panen hanya hasil matang/dewasa (+25) dan bersihkan sampah (+15). Memetik yang muda mengurangi skor dan kesempatan!',
          'Aksi benar berturut-turut membangun pengali Combo (x2 hingga x3) yang melatih fokus dan disiplin menjaga alam.',
        ],
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Pesan Edukasi di Balik Permainan',
        body: 'Permainan ini menanamkan satu refleks sederhana: sebelum mengambil sesuatu dari alam, selalu periksa dua hal—apakah waktunya sudah dibuka, dan apakah ia sudah cukup dewasa?',
      },
    ],
  },
  {
    pageNumber: 117,
    part: 'lampiran',
    chapterCode: 'BAB 12',
    chapterTitle: 'Panduan Game Edukasi “Sasi Interaktif”',
    runningHeader: 'Bab 12 · Panduan Penjaga Sasi',
    variant: 'standard',
    kicker: '12.2 Mekanisme Game 2',
    heading: 'Penjaga Sasi: Simulasi Musyawarah 8 Musim',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dalam Penjaga Sasi, setiap pemain (atau kelompok kelas) mengelola keseimbangan empat indikator utama Negeri Iha: Ekologi Darat, Ekologi Laut, Air & Sungai, serta Harmoni Warga.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Bacakan skenario bersama kelas dan beri waktu 1 menit bagi setiap kelompok menyampaikan pendapat.',
          'Amati dampak langsung pilihan terhadap keempat indikator dan catat Hikmah Sasi & Fiqh al-Bi’ah yang muncul.',
          'Pada akhir musim ke-8, raih gelar Raja & Kewang Teladan (≥85), Sahabat Ekologi (≥65), atau Pelajar Sasi Pemula.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Rekor tertinggi dari ketiga game tersimpan otomatis di perangkat masing-masing (localStorage) sehingga siswa dapat kembali berlatih untuk memperbaiki skor dan pemahaman.',
      },
    ],
  },
  {
    pageNumber: 118,
    part: 'lampiran',
    chapterCode: 'BAB 12',
    chapterTitle: 'Panduan Game Edukasi “Sasi Interaktif”',
    runningHeader: 'Bab 12 · Catatan Skor Kelas',
    variant: 'standard',
    kicker: '12.3 Lembar Aktivitas Game',
    heading: 'Kartu Tantangan & Rekor Belajar Sasi',
    blocks: [
      {
        type: 'table',
        data: {
          caption: 'Tabel 12.2 Catatan Pencapaian Siswa (Dapat Dicetak untuk Guru)',
          headers: ['Nama Permainan', 'Skor Percobaan 1', 'Skor Terbaik', 'Pelajaran Utama yang Kudapat'],
          rows: [
            ['Patroli Kewang', '............', '............', '..........................................'],
            ['Penjaga Sasi (8 Musim)', '............ / 100', '............ / 100', '..........................................'],
            ['Kuis Cerdas Sasi', '............ / 12', '............ / 12', '..........................................'],
          ],
        },
      },
      {
        type: 'worksheet',
        prompt: 'Refleksi setelah bermain:',
        fields: [
          'Keputusan tersulit mana yang paling membuatmu berpikir dalam game Penjaga Sasi?',
          'Bagaimana cara menerapkan pelajaran dari Patroli Kewang saat kamu berada di kebun atau pantai?',
        ],
        lines: 5,
      },
    ],
  },

  // ============ HALAMAN PENUTUP EDISI 120 HALAMAN (Pages 119–120) ============
  {
    pageNumber: 119,
    part: 'lampiran',
    chapterCode: 'LAMPIRAN',
    chapterTitle: 'Glosarium, Pustaka, Indeks & Penutup',
    runningHeader: 'Lembar Evaluasi Validasi Lapangan',
    variant: 'standard',
    kicker: 'Lampiran Validasi',
    heading: 'Lembar Catatan Validasi & Umpan Balik Edisi 120 Halaman',
    blocks: [
      {
        type: 'paragraph',
        text: 'Halaman ini disiapkan bagi pemangku adat Negeri Iha, ahli kebudayaan, guru penguji, dan peserta sosialisasi (85 peserta) untuk menuliskan koreksi istilah lokal, masukan visual, atau rekomendasi pengembangan lanjutan sebelum cetak massal 170 eksemplar.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Nama Validator / Instansi', value: '______________________________________________________' },
          { label: 'Tanggal & Lokasi Review', value: '______________________________________________________' },
          { label: 'Status Kelayakan Naskah', value: '☐ Layak Cetak   ☐ Layak dengan Revisi Kecil   ☐ Perlu Pendalaman' },
        ],
      },
      {
        type: 'notesLines',
        heading: 'Catatan Koreksi Bahasa Lokal, Substansi Adat, Foto & AR:',
        count: 10,
      },
    ],
  },
  {
    pageNumber: 120,
    part: 'lampiran',
    chapterCode: 'LAMPIRAN',
    chapterTitle: 'Glosarium, Pustaka, Indeks & Penutup',
    runningHeader: 'Sampul Belakang Edisi Lengkap 120 Hal',
    variant: 'back-cover',
    kicker: 'Sampul Belakang · Edisi Lengkap 120 Halaman',
    heading: 'Merawat Tradisi, Menghidupkan Masa Depan Kepulauan',
    blocks: [
      {
        type: 'paragraph',
        text: `${BOOK_METADATA.fullTitle} adalah karya edukatif terpadu yang menyatukan 120 halaman naskah bergambar (6 pelat ilustrasi cat air, 6 foto dokumenter hidup, dan 10 diagram infografis), teknologi Realitas Tertambah (AR) 3D berbasis kamera nyata, simulator audio Titah Marinyo, serta tiga permainan konservasi interaktif.`,
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Ringkasan Paket Karya Kreatif Inovatif 2026',
        body: '“Ketika siswa mengarahkan kamera ke halaman buku ini, adat tidak lagi terasa jauh di masa lalu. Ia berdiri hidup di hadapan mereka—mengajak menjaga cengkeh di bukit, sagu di sungai, dan lola di terumbu karang Pulau Seram sebagai amanah bersama.”',
      },
      { type: 'spacer', size: 'md' },
      {
        type: 'kv',
        items: [
          { label: 'Pengusul / Penulis', value: BOOK_METADATA.author },
          { label: 'Tebal Edisi Lengkap', value: '120 Halaman Bergambar & Foto Dokumenter' },
          { label: 'Teknologi Pendamping', value: 'Web App · Studio AR 3D · Audio Tahuri · 3 Game Edukasi' },
          { label: 'Lokasi Budaya', value: BOOK_METADATA.location },
        ],
      },
    ],
  },
];
