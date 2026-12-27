import type { BookPage } from '../../types/book';

export const PART3_CHAPTERS_3_TO_5: BookPage[] = [
  // ============ BAB 3: SASI DARAT (Pages 31–39) ============
  {
    pageNumber: 31,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Sasi Darat',
    variant: 'chapter-opener',
    kicker: 'Bab 3',
    heading: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    subtitle: 'Bagaimana pranata adat merawat kelapa, cengkeh, pala, sagu, dan buah musiman di perbukitan Negeri Iha agar tumbuh matang dan lestari.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Berjalan menapaki jalur setapak menuju kebun di perbukitan Negeri Iha, mata kita akan disambut rindangnya pohon cengkeh, pala, kelapa, serta tanaman buah musiman. Di antara batang-batang yang menjulang itu, terkadang tampak lilitan anyaman daun kelapa muda (janur). Bagi orang luar, lilitan itu mungkin tampak seperti hiasan sederhana. Namun bagi warga negeri, ia adalah tanda sasi—sebuah pesan hukum dan etika agar setiap orang menghormati waktu tumbuh kebun tersebut.',
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Tujuan Belajar Bab 3',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) mengidentifikasi komoditas utama dalam Sasi Darat, (2) membaca makna simbol tanda sasi tradisional, dan (3) menjelaskan manfaat ekologis dari penundaan panen di kebun rempah.',
      },
    ],
  },
  {
    pageNumber: 32,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Pelat Ilustrasi Sasi Darat',
    variant: 'plate',
    kicker: 'Pelat Visual 3.1',
    heading: 'Kebun Rempah Negeri Iha & Tanda Sasi',
    blocks: [
      {
        type: 'illustration',
        id: 'darat',
        figureLabel: 'Gambar 3.1',
        caption: 'Ilustrasi botani dan etnografi Sasi Darat: pohon pala dengan fuli merah, cengkeh berbunga, pakis hutan, dan batang kelapa yang dililit janur tanda sasi.',
      },
      {
        type: 'paragraph',
        text: 'Amati keragaman lapisan tajuk pohon pada ilustrasi di atas. Kebun tradisional Maluku jarang berupa satu jenis tanaman tunggal (monokultur), melainkan agroforestri berlapis yang meniru ekosistem hutan alami sehingga tanah tetap lembap dan kaya satwa penyerbuk.',
      },
    ],
  },
  {
    pageNumber: 33,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Komoditas Sasi Darat',
    variant: 'standard',
    kicker: '3.1 Ragam Tanaman',
    heading: 'Komoditas Utama yang Dilindungi Sasi Darat',
    blocks: [
      {
        type: 'paragraph',
        text: 'Sasi darat di Negeri Iha mencakup beragam tanaman yang memiliki nilai pangan, ekonomi, maupun ekologi tinggi. Penetapan objek sasi selalu mempertimbangkan musim berbuah dan kebutuhan warga negeri.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 3.1 Profil Komoditas Utama Sasi Darat Negeri Iha',
          headers: ['Tanaman', 'Nama Ilmiah', 'Manfaat & Alasan Disasikan'],
          rows: [
            ['Kelapa', 'Cocos nucifera', 'Sumber minyak, santan, kopra, dan bahan bangunan; sasi mencegah pemetikan buah terlalu muda.'],
            ['Cengkeh', 'Syzygium aromaticum', 'Rempah bernilai tinggi; sasi menjaga mutu kuncup bunga dan ketertiban waktu panen.'],
            ['Pala', 'Myristica fragrans', 'Menghasilkan biji & fuli merah; buah harus cukup umur agar aroma & kualitas optimal.'],
            ['Sagu', 'Metroxylon sagu', 'Cadangan pangan pokok; sasi mengatur rotasi tebang agar rumpun sagu terus beregenerasi.'],
            ['Buah Musiman', 'Durian, langsat, manggis, duku', 'Mencegah kerusakan dahan dan memastikan panen adil bagi pemilik kebun maupun warga.'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Pada tingkat keluarga, pemilik kebun juga dapat memohon pemasangan tanda sasi pribadi (seperti sasi kelapa atau sasi buah) melalui pemberitahuan kepada perangkat adat agar hasil kebunnya terlindungi dari pengambilan sebelum waktunya.',
      },
    ],
  },
  {
    pageNumber: 34,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Botani Rempah Maluku',
    variant: 'standard',
    kicker: '3.1 Mengenal Lebih Dekat',
    heading: 'Mengapa Pala dan Cengkeh Butuh Waktu Matang?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dari sudut pandang botani, memanen cengkeh atau pala terlalu cepat bukan hanya merugikan petani secara ekonomi, tetapi juga mengganggu siklus hidup pohon dan menurunkan kandungan minyak atsiri yang menjadi ciri khas rempah Maluku.',
      },
      {
        type: 'list',
        title: 'Perbedaan Panen Dini vs Panen Tepat Waktu',
        items: [
          'Cengkeh yang dipetik tepat sebelum bunga mekar memiliki aroma tajam, bobot kering maksimal, dan tidak merusak tunas ranting musim berikutnya.',
          'Buah pala yang sudah membelah alami di pohon memperlihatkan fuli merah cerah dan biji keras yang bernilai jual tinggi sekaligus layak menjadi bibit.',
          'Kelapa tua yang jatuh atau dipanen pada umur optimal menghasilkan kadar santan serta kopra jauh lebih baik dibanding kelapa yang dipetik prematur.',
          'Penebangan batang sagu hanya pada fase matang sebelum berbunga memungkinkan anakan di sekitarnya tumbuh menggantikan induknya.',
        ],
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Tahukah Kamu?',
        body: 'Satu pohon pala betina yang dirawat dengan baik dapat terus berbuah hingga puluhan tahun. Menjaga cabang agar tidak patah saat panen adalah bagian dari etika berkebun yang diwariskan turun-temurun.',
      },
    ],
  },
  {
    pageNumber: 35,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Anatomi Tanda Sasi',
    variant: 'standard',
    kicker: '3.2 Simbol Visual',
    heading: 'Anatomi dan Makna Tanda Sasi Tradisional',
    blocks: [
      {
        type: 'paragraph',
        text: 'Salah satu kejeniusan komunikasi visual tradisional Maluku adalah tanda sasi. Tanpa menggunakan papan besi atau cat kimia, sebuah anyaman daun kelapa muda yang diikatkan di batang pohon dapat dikenali dari kejauhan dan dihormati seluruh masyarakat.',
      },
      {
        type: 'diagram',
        id: 'tanda-sasi',
        figureLabel: 'Diagram 3.1',
        caption: 'Bagian-bagian tanda sasi tradisional dan pesan etis di balik pemilihan bahan alami yang terurai kembali ke tanah.',
      },
      {
        type: 'paragraph',
        text: 'Di beberapa kawasan negeri adat Maluku, variasi bentuk anyaman atau tambahan daun tertentu juga dapat menandakan jenis kepemilikan (sasi negeri bersama atau sasi kebun keluarga). Bentuk detail yang berlaku khas di Negeri Iha diverifikasi langsung bersama Kewang.',
      },
    ],
  },
  {
    pageNumber: 36,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Ekologi Tanah & Penyerbukan',
    variant: 'standard',
    kicker: '3.3 Ekologi Kebun',
    heading: 'Peran Hutan Campuran bagi Tanah, Air & Satwa',
    blocks: [
      {
        type: 'paragraph',
        text: 'Ketika masa tutup sasi berlangsung, aktivitas keluar-masuk manusia di dalam kebun berkurang secara nyata. Situasi tenang ini memberi ruang bagi burung pemakan buah, lebah, kupu-kupu, dan serangga penyerbuk untuk bekerja secara alami.',
      },
      {
        type: 'list',
        title: 'Manfaat Ekologis Masa Tenang di Kebun Sasi',
        items: [
          'Serasah daun cengkeh, pala, dan kelapa yang tidak terus-menerus diinjak berubah menjadi humus penyubur tanah.',
          'Akar pohon hutan campuran mengikat tanah vulkanik di lereng bukit sehingga mengurangi risiko erosi saat musim hujan.',
          'Burung dan kelelawar membantu penyerbukan bunga serta penyebaran biji pohon hutan secara alami.',
          'Tajuk berlapis menjaga suhu udara tetap sejuk dan menyimpan cadangan uap air di perbukitan Huamual.',
        ],
      },
      {
        type: 'quote',
        text: '“Kebun yang diberi waktu beristirahat akan membalasnya dengan tanah yang gembur, mata air yang bertahan, dan panen yang menenangkan.”',
        attribution: 'Pelajaran Ekologi Sasi Darat',
      },
    ],
  },
  {
    pageNumber: 37,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Waktu Buka-Tutup Sasi Darat',
    variant: 'standard',
    kicker: '3.3 Pengelolaan Panen',
    heading: 'Menentukan Saat Tutup dan Buka Sasi Darat',
    blocks: [
      {
        type: 'paragraph',
        text: 'Penentuan lamanya tutup sasi darat tidak dilakukan secara acak. Kewang dan pemilik kebun mengamati tanda fisik tanaman—seperti usia pentil buah kelapa, kuncup bunga cengkeh, atau kematangan batang sagu—lalu melaporkannya kepada Saniri Negeri.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 3.2 Gambaran Durasi Umum Perlindungan Sasi Darat',
          headers: ['Objek Sasi', 'Perkiraan Masa Jeda', 'Indikator Siap Buka Sasi'],
          rows: [
            ['Kelapa (Kebun Negeri)', '± 3–4 bulan per siklus', 'Sabut kecokelatan, air berkurang, daging buah tebal dan berminyak.'],
            ['Cengkeh', 'Masa pemeliharaan hingga berbunga', 'Kuncup bunga menggelembung kemerahan sebelum mekar penuh.'],
            ['Pala', 'Sepanjang pertumbuhan buah muda', 'Kulit buah kekuningan mulai merekah memperlihatkan fuli merah.'],
            ['Buah Musiman', '± 2–4 bulan menjelang matang', 'Aroma khas tercium, kulit matang, sebagian buah mulai gugur alami.'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Catatan: Durasi pasti di Negeri Iha disesuaikan dengan kesepakatan adat setempat dan kondisi cuaca tahun berjalan yang dicatat melalui wawancara lapangan bersama Kewang.',
      },
    ],
  },
  {
    pageNumber: 38,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Studi Kasus Kebun',
    variant: 'standard',
    kicker: '3.4 Studi Kasus Edukasi',
    heading: 'Perbandingan Kebun Bersasi dan Tanpa Pengaturan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Untuk memudahkan siswa melihat dampak nyata sasi darat, bayangkan dua kebun kelapa dan pala berdampingan dengan luas serta kesuburan tanah yang sama.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 3.3 Simulasi Dampak Pengelolaan Kebun',
          headers: ['Aspek Pengamatan', 'Kebun dengan Sasi Teratur', 'Kebun Tanpa Pengaturan'],
          rows: [
            ['Kematangan Panen', 'Seragam matang sehingga nilai jual optimal.', 'Tercampur buah muda sehingga harga dan mutu turun.'],
            ['Kerusakan Pohon', 'Minim karena pemanenan dilakukan bersama secara tertib.', 'Sering terjadi patah dahan akibat panen tergesa-gesa.'],
            ['Keamanan Sosial', 'Terjaga oleh rasa hormat dan pengawasan Kewang.', 'Rawan kecurigaan dan perselisihan antar-warga.'],
            ['Kesehatan Tanah', 'Subur oleh serasah alami selama masa tenang.', 'Lebih padat dan rentan tererosi bila sering terganggu.'],
          ],
        },
      },
      {
        type: 'qr',
        data: {
          code: 'SI-03-DARAT',
          title: 'Model 3D Tanda Sasi & Pohon Pala',
          description: 'Putar dan perbesar bentuk anyaman janur tanda sasi serta penampang buah pala matang dalam tampilan 3D/AR.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Aset 3D interaktif menampilkan lilitan janur pada batang kelapa serta lapisan buah pala (daging buah, fuli merah, tempurung, dan biji).',
        },
      },
    ],
  },
  {
    pageNumber: 39,
    part: 'ekologi',
    chapterCode: 'BAB 3',
    chapterTitle: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    runningHeader: 'Bab 3 · Latihan Sasi Darat',
    variant: 'standard',
    kicker: '3.5 Aktivitas Siswa',
    heading: 'Lembar Pengamatan Mini: Rempah di Dapurku',
    blocks: [
      {
        type: 'paragraph',
        text: 'Tradisi Sasi Darat terasa jauh lebih dekat ketika kita menyadari bahwa cengkeh, pala, kelapa, dan sagu hadir langsung di meja makan keluarga kita.',
      },
      {
        type: 'worksheet',
        prompt: 'Amati rempah atau hasil kebun di rumahmu, lalu lengkapi catatan berikut:',
        fields: [
          '1. Sebutkan dua jenis rempah Maluku (seperti cengkeh, pala, atau kayu manis) yang ada di dapur rumahmu dan kegunaannya!',
          '2. Gambarlah atau jelaskan ciri buah/biji yang sudah matang sempurna menurut pengetahuan orang tuamu!',
          '3. Mengapa tanda sasi dibuat dari daun kelapa alami dan bukan dari plastik atau papan seng?',
        ],
        lines: 6,
      },
    ],
  },

  // ============ BAB 4: SASI LAUT (Pages 40–48) ============
  {
    pageNumber: 40,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Sasi Laut',
    variant: 'chapter-opener',
    kicker: 'Bab 4',
    heading: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    subtitle: 'Menjaga rumah ikan, kerang lola, teripang, dan padang lamun di perairan petuanan Negeri Iha agar laut terus memberi kehidupan.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Berdiri di tepian pantai Negeri Iha saat air laut surut, kita dapat menyaksikan hamparan biru bening yang menyimpan hutan bawah laut luar biasa: terumbu karang warna-warni, padang lamun yang bergoyang mengikuti arus, cangkang lola yang berkilau bak mutiara, serta teripang yang bekerja diam-diam menyaring pasir pantai. Di sinilah Sasi Laut hadir sebagai perisai adat yang melindungi kekayaan pesisir agar tidak habis oleh kerakusan sesaat.',
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Tujuan Belajar Bab 4',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) mengenali biota unggulan Sasi Laut Negeri Iha, (2) menjelaskan keterkaitan terumbu karang, padang lamun, lola, dan teripang, serta (3) mengidentifikasi ancaman modern terhadap ekosistem pesisir.',
      },
    ],
  },
  {
    pageNumber: 41,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Pelat Ilustrasi Sasi Laut',
    variant: 'plate',
    kicker: 'Pelat Visual 4.1',
    heading: 'Penampang Ekosistem Sasi Laut Negeri Iha',
    blocks: [
      {
        type: 'illustration',
        id: 'laut',
        figureLabel: 'Gambar 4.1',
        caption: 'Penampang bawah laut pesisir Negeri Iha yang sehat: terumbu karang, kerang lola (Trochus niloticus), teripang, padang lamun, dan kawanan ikan karang.',
      },
      {
        type: 'paragraph',
        text: 'Perhatikan bagaimana bagian atas (bukit hijau dan perahu tradisional) berpadu dengan dunia bawah air yang jernih. Sasi laut menjaga harmoni antara aktivitas nelayan dan keberlangsungan hidup biota karang.',
      },
    ],
  },
  {
    pageNumber: 42,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Mengenal Lola & Teripang',
    variant: 'standard',
    kicker: '4.1 Biota Unggulan',
    heading: 'Kerang Lola dan Teripang: Permata Ekologi Pesisir',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dalam tradisi Sasi Laut Maluku, kerang lola dan teripang adalah dua jenis biota yang paling sering dilindungi. Mengapa keduanya begitu istimewa? Karena selain memiliki nilai ekonomi tinggi bagi keluarga pesisir, keduanya juga menjalankan “pekerjaan pembersihan” alami di terumbu karang.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 4.1 Peran Ekologis Biota Utama dalam Sasi Laut',
          headers: ['Biota Laut', 'Peran di Alam', 'Risiko Jika Diambil Terlalu Kecil'],
          rows: [
            ['Lola (Trochus niloticus)', 'Memakan alga berlebih sehingga karang mendapat sinar matahari cukup untuk tumbuh.', 'Belum sempat bertelur sehingga populasi di teluk bisa habis drastis.'],
            ['Teripang (Holothuroidea)', 'Menyaring pasir dasar laut, mengurai sisa organik, dan menjaga keseimbangan nutrien.', 'Kualitas dasar laut menurun dan pertumbuhan padang lamun terganggu.'],
            ['Ikan Karang', 'Menjaga rantai makanan laut dan menjadi sumber protein harian nelayan.', 'Tangkapan semakin kecil dan mengharuskan nelayan melaut lebih jauh.'],
            ['Batu Laga / Kerang Lain', 'Bagian dari keanekaragaman hayati terumbu karang dangkal.', 'Hilangnya keseimbangan antara pemakan alga dan pertumbuhan karang.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 43,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Siklus Reproduksi Biota',
    variant: 'standard',
    kicker: '4.1 Sains Pesisir',
    heading: 'Mengapa Lola Butuh Masa Tutup Lebih Panjang?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Lola tumbuh relatif lambat di atas terumbu karang. Untuk mencapai ukuran dewasa yang ideal dan sempat berkembang biak minimal sekali atau dua kali, seekor lola memerlukan waktu sekitar satu hingga dua tahun sejak larva menempel di karang.',
      },
      {
        type: 'list',
        title: 'Prinsip Panen Selektif saat Buka Sasi Laut',
        items: [
          'Hanya mengambil lola dan teripang yang telah melewati ukuran minimum kesepakatan adat agar induk muda tetap tersisa.',
          'Tidak mematahkan atau membalik bongkahan karang hidup saat mencari biota di sela-sela bebatuan.',
          'Menggunakan alat tangkap ramah lingkungan tanpa bom ikan, racun potasium, atau jaring yang merusak dasar laut.',
          'Mematuhi batas wilayah dan durasi buka sasi yang telah diumumkan Marinyo.',
        ],
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Efek Limpahan (Spillover Effect)',
        body: 'Ketika zona sasi laut ditutup dengan baik, populasi ikan dan kerang berkembang padat sehingga sebagian bergerak keluar ke perairan sekitar—memberi manfaat tangkapan bagi nelayan bahkan di luar area tutup.',
      },
    ],
  },
  {
    pageNumber: 44,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Padang Lamun & Karang',
    variant: 'standard',
    kicker: '4.2 Rumah Kehidupan Laut',
    heading: 'Terumbu Karang dan Padang Lamun sebagai Benteng Pantai',
    blocks: [
      {
        type: 'paragraph',
        text: 'Terumbu karang sering disebut sebagai “hutan hujan di bawah laut” karena menyimpan ribuan spesies dalam ruang yang sempit. Sementara itu, padang lamun yang tumbuh di perairan dangkal berpasir berperan seperti taman asuh bagi anak-anak ikan sebelum mereka berenang ke karang yang lebih dalam.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Pemecah Ombak Alami', value: 'Struktur terumbu karang mampu meredam sebagian besar energi gelombang besar sehingga pantai Negeri Iha terlindung dari abrasi.' },
          { label: 'Penyaring Sedimen', value: 'Daun lamun memperlambat arus laut dan menahan lumpur agar air di sekitar karang tetap bening.' },
          { label: 'Penyerap Karbon Biru', value: 'Padang lamun dan hutan mangrove menyimpan karbon di dalam sedimen dasar laut, membantu meredam perubahan iklim.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Menjaga Sasi Laut berarti menjaga benteng perlindungan alami desa pesisir dari gelombang pasang dan ancaman kenaikan muka air laut di masa depan.',
      },
    ],
  },
  {
    pageNumber: 45,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Jaring Ekologi Laut',
    variant: 'standard',
    kicker: '4.2 Keterhubungan Biota',
    heading: 'Jaring Ekologi Sasi Laut Negeri Iha',
    blocks: [
      {
        type: 'paragraph',
        text: 'Tidak ada satu pun makhluk di pesisir yang hidup sendirian. Diagram berikut menunjukkan bagaimana kesehatan terumbu karang, padang lamun, lola, teripang, dan ikan muda terhubung langsung dengan ketahanan pangan masyarakat.',
      },
      {
        type: 'diagram',
        id: 'rantai-ekologi',
        figureLabel: 'Diagram 4.1',
        caption: 'Rantai saling ketergantungan antara ekosistem pesisir dan kesejahteraan masyarakat adat melalui Sasi Laut.',
      },
      {
        type: 'paragraph',
        text: 'Jika salah satu mata rantai terputus—misalnya teripang habis ditangkap—pasir pantai menjadi kurang bersih, alga berlebih menutupi karang, ikan karang kehilangan tempat tinggal, dan hasil nelayan pun ikut menyusut.',
      },
    ],
  },
  {
    pageNumber: 46,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Ancaman Pesisir Modern',
    variant: 'standard',
    kicker: '4.3 Tantangan Laut',
    heading: 'Ancaman Terhadap Laut Kita Hari Ini',
    blocks: [
      {
        type: 'paragraph',
        text: 'Di luar praktik penangkapan berlebih, ekosistem laut Pulau Seram juga menghadapi ancaman baru yang membutuhkan kepedulian bersama dari darat maupun dari laut.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 4.2 Ancaman Pesisir dan Upaya Pencegahan Berbasis Adat',
          headers: ['Ancaman', 'Dampak pada Ekosistem', 'Langkah Pencegahan Bersama'],
          rows: [
            ['Sampah Plastik', 'Menutup karang, tertelan ikan/penyu, mencemari pantai.', 'Kurangi plastik sekali pakai & rutinkan bersih pantai bersama.'],
            ['Bom / Racun Ikan', 'Menghancurkan karang puluhan tahun dalam sekejap.', 'Penguatan patroli Kewang Laut dan edukasi hukum adat/negara.'],
            ['Jangkar Perahu Ceroboh', 'Mematahkan cabang karang keras di zona dangkal.', 'Gunakan titik labuh pasir atau pelampung tambat sederhana.'],
            ['Limbah & Sedimen Darat', 'Mengeruhkan air sehingga menghambat fotosintesis karang.', 'Sinergi Sasi Darat dan Sasi Sungai untuk menahan erosi.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 47,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Etika Menjaga Pantai',
    variant: 'standard',
    kicker: '4.4 Aksi Nyata',
    heading: 'Panduan Pelajar & Wisatawan Ramah Sasi Laut',
    blocks: [
      {
        type: 'paragraph',
        text: 'Keindahan pesisir Maluku kini menarik banyak pengunjung. Siapa pun yang datang menikmati laut Negeri Iha—baik warga sendiri, pelajar yang belajar, maupun tamu dari luar—diajak mematuhi tata krama pesisir.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Bertanya kepada warga atau Kewang mengenai zona yang sedang dalam masa tutup sasi sebelum menyelam atau memancing.',
          'Tidak menginjak, mematahkan, atau membawa pulang karang hidup serta cangkang kerang sebagai oleh-oleh.',
          'Membawa kembali seluruh sampah kemasan pribadi hingga tempat pembuangan yang benar di darat.',
          'Mendokumentasikan keindahan laut secara bijak untuk menginspirasi pelestarian, bukan untuk mengeksploitasi.',
        ],
      },
      {
        type: 'qr',
        data: {
          code: 'SI-04-LAUT',
          title: 'Visualisasi 3D Terumbu Karang & Lola',
          description: 'Jelajahi bentuk cangkang lola, teripang, dan ekosistem karang sehat dalam fitur interaktif Sasi Laut.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Mode AR memunculkan miniatur ekosistem terumbu karang pesisir dengan informasi singkat mengenai peran ekologis setiap biota.',
        },
      },
    ],
  },
  {
    pageNumber: 48,
    part: 'ekologi',
    chapterCode: 'BAB 4',
    chapterTitle: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    runningHeader: 'Bab 4 · Refleksi Sasi Laut',
    variant: 'standard',
    kicker: '4.5 Aktivitas Kelas',
    heading: 'Latihan Kreatif: Pesan dari Dasar Laut Negeri Iha',
    blocks: [
      {
        type: 'paragraph',
        text: 'Bayangkan terumbu karang, kerang lola, dan teripang di pantai Negeri Iha dapat berbicara kepada manusia saat musim tutup sasi berlangsung. Apa yang ingin mereka sampaikan?',
      },
      {
        type: 'worksheet',
        prompt: 'Tuliskan pesan atau buatlah sketsa poster singkat di bawah ini:',
        fields: [
          '1. Tuliskan 3–4 kalimat pesan dari seekor kerang lola kepada pelajar di Negeri Iha!',
          '2. Sebutkan dua kebiasaan ramah laut yang dapat kamu mulai dari minggu ini!',
          '3. Bagaimana perasaanmu jika pesisir tetap bersih dan ikan tetap melimpah sepuluh tahun lagi?',
        ],
        lines: 6,
      },
    ],
  },

  // ============ BAB 5: SASI SUNGAI & SASI DALAM NEGERI (Pages 49–57) ============
  {
    pageNumber: 49,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Sasi Sungai & Dalam Negeri',
    variant: 'chapter-opener',
    kicker: 'Bab 5',
    heading: 'Sasi Sungai & Sasi Dalam Negeri',
    subtitle: 'Merawat urat nadi air tawar di sela hutan sagu sekaligus membangun ketertiban, kebersihan, dan kerukunan di ruang hidup bersama.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Selain hutan rempah di lereng bukit dan terumbu karang di laut, ada dua ruang yang sering luput dari perhatian namun sangat menentukan mutu kehidupan warga: aliran sungai dan ruang sosial di dalam kampung itu sendiri. Di Negeri Iha, kedua ruang ini turut dijaga melalui Sasi Sungai dan Sasi Dalam Negeri.',
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Tujuan Belajar Bab 5',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) menjelaskan peran hutan sagu dan Sasi Sungai bagi ketahanan air tawar, (2) memahami ruang lingkup Sasi Dalam Negeri bagi etika sosial, dan (3) membandingkan keempat pilar sasi Negeri Iha secara utuh.',
      },
    ],
  },
  {
    pageNumber: 50,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Pelat Ilustrasi Sasi Sungai',
    variant: 'plate',
    kicker: 'Pelat Visual 5.1',
    heading: 'Aliran Sungai Jernih & Hutan Sagu Huamual',
    blocks: [
      {
        type: 'illustration',
        id: 'sungai',
        figureLabel: 'Gambar 5.1',
        caption: 'Konservasi Sasi Sungai di Pulau Seram: aliran air pegunungan yang jernih di sela rumpun sagu, akar pohon penyaring alami, serta habitat ikan dan udang air tawar.',
      },
      {
        type: 'paragraph',
        text: 'Akar rumpun sagu dan pepohonan tepian sungai berperan seperti spons raksasa yang menahan air hujan saat musim basah dan melepasnya perlahan pada musim kemarau.',
      },
    ],
  },
  {
    pageNumber: 51,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Mata Air & Hutan Sagu',
    variant: 'standard',
    kicker: '5.1 Ekologi Air Tawar',
    heading: 'Hutan Sagu: Penjaga Air Bersih dan Pangan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Di Pulau Seram, keberadaan sungai yang bening tidak bisa dilepaskan dari ekosistem hutan sagu di tepiannya. Rumpun sagu tumbuh subur di lahan basah dan memiliki sistem perakaran rapat yang menyaring lumpur sekaligus menahan tebing sungai agar tidak mudah longsor.',
      },
      {
        type: 'list',
        title: 'Mengapa Sasi Sungai Sangat Vital bagi Pulau Kecil?',
        items: [
          'Melindungi mata air hulu yang memasok kebutuhan air minum, memasak, dan bersuci (wudu) warga.',
          'Menjaga kelangsungan ikan air tawar, udang sungai, dan belut lokal dari penggunaan racun atau setrum.',
          'Mengurangi masuknya sampah dan limbah rumah tangga ke muara sehingga terumbu karang di pantai tetap sehat.',
          'Memastikan keberlanjutan hutan sagu sebagai cadangan pangan lokal yang tahan menghadapi perubahan iklim.',
        ],
      },
    ],
  },
  {
    pageNumber: 52,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Aturan Sasi Sungai',
    variant: 'standard',
    kicker: '5.1 Praktik Perlindungan',
    heading: 'Etika Penggunaan Sungai & Zona Pemulihan Ikan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Pada praktik Sasi Sungai, beberapa bagian aliran sungai atau lubuk ditetapkan sebagai zona istirahat bagi ikan dan udang untuk bertelur. Di samping pembatasan penangkapan, aturan adat juga menekankan kebiasaan baik menjaga kebersihan sepanjang bantaran sungai.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 5.1 Contoh Aturan Ramah Sungai dalam Kearifan Sasi',
          headers: ['Tindakan yang Dianjurkan', 'Tindakan yang Dilarang'],
          rows: [
            ['Menanam kembali pohon peneduh & sagu di tepi sungai.', 'Menebang habis vegetasi pelindung mata air dan tebing.'],
            ['Menggunakan bubu atau pancing selektif saat buka sasi.', 'Menangkap ikan dengan racun akar berlebihan, bahan kimia, atau setrum.'],
            ['Menjaga jarak pembuangan limbah rumah tangga dari aliran.', 'Membuang sampah plastik, popok, atau minyak langsung ke sungai.'],
            ['Bergotong royong membersihkan ranting penyumbat arus.', 'Merusak bendungan alami atau bebatuan habitat udang.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 53,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Indikator Sungai Sehat',
    variant: 'standard',
    kicker: '5.1 Sains Sederhana',
    heading: 'Cara Sederhana Mengenali Sungai yang Sehat',
    blocks: [
      {
        type: 'paragraph',
        text: 'Siswa dapat belajar menjadi pengamat lingkungan muda dengan memeriksa tanda-tanda sederhana di sungai terdekat bersama guru atau orang tua. Pengetahuan ilmiah modern ini memperkuat cara orang tua adat menilai kondisi alam.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Kejernihan & Bau Air', value: 'Air sungai sehat terlihat jernih (kecuali sesaat setelah hujan lebat), tidak berbau menyengat, dan tidak berbusa kimia.' },
          { label: 'Ragam Biota Kecil', value: 'Kehadiran udang air tawar, ikan kecil, dan capung di tepian menandakan kandungan oksigen terlarut masih baik.' },
          { label: 'Kerapatan Tumbuhan Tepi', value: 'Pohon sagu, pakis, dan bambu menjaga air tetap sejuk sekaligus menjadi rumah bagi satwa kecil.' },
          { label: 'Bebas Sampah Buatan', value: 'Tidak tampak tumpukan plastik, botol, atau kain yang tersangkut di bebatuan dan akar pohon.' },
        ],
      },
    ],
  },
  {
    pageNumber: 54,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Sasi Dalam Negeri',
    variant: 'standard',
    kicker: '5.2 Etika Sosial Negeri',
    heading: 'Sasi Dalam Negeri: Merawat Harmoni Kampung',
    blocks: [
      {
        type: 'paragraph',
        text: 'Yang membuat tradisi sasi di Negeri Iha begitu kaya adalah hadirnya dimensi sosial bernama Sasi Dalam Negeri. Jika ketiga sasi sebelumnya mengatur hubungan manusia dengan hutan, laut, dan sungai, maka Sasi Dalam Negeri menjaga ketenteraman, etika pergaulan, kebersihan lingkungan kampung, dan penghormatan terhadap ruang bersama.',
      },
      {
        type: 'list',
        title: 'Nilai-Nilai Utama yang Dijaga Sasi Dalam Negeri',
        items: [
          'Kebersihan halaman rumah, jalan setapak, fasilitas umum, dan area sekitar rumah ibadah.',
          'Ketertiban waktu istirahat malam dan sopan santun bertetangga agar tidak mengganggu kenyamanan warga.',
          'Penghormatan terhadap harta milik bersama serta larangan merusak fasilitas pendidikan atau balai adat.',
          'Pencegahan perselisihan melalui musyawarah yang mengedepankan rasa persaudaraan sesama anak negeri.',
        ],
      },
      {
        type: 'quote',
        text: '“Alam yang bersih lahir dari hati dan kampung yang tertib. Sasi Dalam Negeri mengingatkan bahwa ekologi sejati dimulai dari halaman rumah kita sendiri.”',
        attribution: 'Refleksi Nilai Sosial Negeri Iha',
      },
    ],
  },
  {
    pageNumber: 55,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Sasi dalam Kehidupan Sekolah',
    variant: 'standard',
    kicker: '5.2 Penerapan Kontekstual',
    heading: 'Menghidupkan Semangat Sasi di Sekolah & Rumah',
    blocks: [
      {
        type: 'paragraph',
        text: 'Apakah nilai Sasi Dalam Negeri hanya berlaku saat ada tanda janur? Tidak! Pelajar dapat menerapkan semangatnya setiap hari di ruang kelas, halaman sekolah, maupun lingkungan rumah.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 5.2 Contoh Penerapan Nilai Sasi di Lingkungan Sekolah',
          headers: ['Nilai Sasi', 'Wujud Nyata di Sekolah', 'Dampak Positif'],
          rows: [
            ['Disiplin & Menahan Diri', 'Menjaga kebersihan meja, tidak mencoret dinding kelas.', 'Ruang belajar nyaman dan tahan lama.'],
            ['Peduli Air & Energi', 'Menutup keran wudu/toilet & mematikan lampu siang hari.', 'Menghemat sumber daya alam bersama.'],
            ['Gotong Royong (Masohi)', 'Melaksanakan piket kelas dan merawat kebun sekolah.', 'Tumbuh rasa memiliki & solidaritas teman.'],
            ['Hormat pada Musyawarah', 'Menyelesaikan perbedaan pendapat dengan dialog santun.', 'Lingkungan sekolah rukun dan ramah anak.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 56,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Kalender Musim & Sasi',
    variant: 'standard',
    kicker: '5.3 Sintesis Tahunan',
    heading: 'Kalender Musim dan Ritme Pengaturan Sasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Agar mudah membayangkan bagaimana seluruh jenis sasi bekerja sepanjang tahun, diagram kalender berikut menyajikan ilustrasi ritme musim angin, masa tutup perlindungan, serta perkiraan jeda panen.',
      },
      {
        type: 'diagram',
        id: 'kalender-sasi',
        figureLabel: 'Diagram 5.1',
        caption: 'Ilustrasi kalender tahunan yang memadukan musim angin Maluku dengan siklus tutup dan buka berbagai jenis sasi.',
      },
      {
        type: 'paragraph',
        text: 'Jadwal ini bersifat ilustratif untuk tujuan edukasi. Pelaksanaan aktual setiap tahun di Negeri Iha ditetapkan secara musyawarah oleh Saniri Negeri bersama Kewang dengan membaca cuaca nyata.',
      },
    ],
  },
  {
    pageNumber: 57,
    part: 'ekologi',
    chapterCode: 'BAB 5',
    chapterTitle: 'Sasi Sungai & Sasi Dalam Negeri',
    runningHeader: 'Bab 5 · Matriks Empat Pilar Sasi',
    variant: 'standard',
    kicker: '5.3 Rangkuman Bagian I',
    heading: 'Perbandingan Utuh Empat Pilar Sasi Negeri Iha',
    blocks: [
      {
        type: 'table',
        data: {
          caption: 'Tabel 5.3 Ringkasan Klasifikasi Empat Pilar Sasi Negeri Iha',
          headers: ['Pilar Sasi', 'Wilayah', 'Objek Utama', 'Hasil yang Dijaga'],
          rows: [
            ['Sasi Darat', 'Bukit & kebun', 'Cengkeh, pala, kelapa, sagu, buah', 'Mutu panen, kesuburan tanah, keamanan kebun.'],
            ['Sasi Laut', 'Pesisir & karang', 'Lola, teripang, lamun, ikan karang', 'Populasi biota laut & benteng alami pantai.'],
            ['Sasi Sungai', 'Hulu & lembah', 'Mata air, ikan/udang tawar, sagu tepian', 'Air bersih harian & kesehatan muara.'],
            ['Sasi Dalam Negeri', 'Permukiman', 'Fasilitas umum, etika & ketertiban warga', 'Kerukunan sosial, kebersihan & rasa aman.'],
          ],
        },
      },
      {
        type: 'qr',
        data: {
          code: 'SI-05-SUNGAI',
          title: 'Audio Suasana Alam & Penjelasan Sungai Sagu',
          description: 'Dengarkan rekaman suasana aliran sungai pegunungan dan penjelasan singkat fungsi ekologis hutan sagu.',
          mediaType: 'Audio',
          sampleTranscript: 'Narasi audio menjelaskan hubungan antara kerimbunan hutan sagu di tepian sungai dan kejernihan air yang mengalir menuju pantai Negeri Iha.',
        },
      },
    ],
  },
];
