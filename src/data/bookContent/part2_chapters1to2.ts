import type { BookPage } from '../../types/book';

export const PART2_CHAPTERS_1_TO_2: BookPage[] = [
  // ============ BAB 1 (Pages 13–21) ============
  {
    pageNumber: 13,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Negeri Iha & Bentang Ekologi',
    variant: 'chapter-opener',
    kicker: 'Bab 1',
    heading: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    subtitle: 'Mengenal ruang hidup kepulauan, perbukitan rempah, sungai berair jernih, dan pesisir yang saling terhubung di Jazirah Huamual.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Untuk memahami mengapa tradisi sasi begitu penting, kita perlu memulai perjalanan dari tempat ia bertumbuh. Negeri Iha terletak di Jazirah Huamual, Kabupaten Seram Bagian Barat, Provinsi Maluku. Seperti banyak negeri adat di Pulau Seram, kehidupan masyarakat Negeri Iha dibentuk oleh pertemuan yang erat antara daratan berbukit yang subur, aliran sungai yang menghidupi hutan sagu, serta hamparan laut pesisir yang kaya akan biota karang.',
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Tujuan Belajar Bab 1',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) menjelaskan letak geografis dan karakter ekologis Negeri Iha, (2) mengidentifikasi hubungan antara hutan, sungai, permukiman, dan laut pada pulau kecil, serta (3) mengenali tantangan lingkungan modern yang dihadapi masyarakat kepulauan.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Wilayah Administratif', value: 'Kecamatan Huamual, Kabupaten Seram Bagian Barat, Maluku' },
          { label: 'Pulau', value: 'Pulau Seram (bagian barat / Jazirah Huamual)' },
          { label: 'Ciri Bentang Alam', value: 'Perbukitan rempah, dataran hutan sagu, pesisir teluk & karang' },
          { label: 'Identitas Sosial', value: 'Negeri adat Islam dengan pranata Raja, Saniri, Kewang & Marinyo' },
        ],
      },
    ],
  },
  {
    pageNumber: 14,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Posisi Geografis & Huamual',
    variant: 'standard',
    kicker: '1.1 Geografi Lokal',
    heading: 'Jazirah Huamual: Pertemuan Hutan dan Laut',
    blocks: [
      {
        type: 'paragraph',
        text: 'Jazirah Huamual berada di sisi barat Pulau Seram yang berhadapan dengan perairan selat dan pulau-pulau di Maluku Tengah. Bentang topografinya yang sempit namun berbukit membuat jarak antara puncak hutan dan garis pantai relatif dekat. Artinya, setiap perubahan yang terjadi di kawasan kebun atas—seperti penebangan pohon berlebihan atau pembukaan lahan tanpa terasering—akan terasa dampaknya hingga ke aliran sungai dan terumbu karang di pesisir.',
      },
      {
        type: 'paragraph',
        text: 'Secara iklim, wilayah ini mengikuti irama angin muson Maluku: angin barat yang membawa hujan dan gelombang tinggi, angin timur yang cenderung lebih sejuk dengan perairan yang berbeda arusnya, serta masa pancaroba di antara keduanya. Pola angin dan curah hujan inilah yang selama berabad-abad menjadi penentu alami kapan tanaman berbunga, kapan ikan bertelur, dan kapan masyarakat harus menahan diri untuk tidak memanen secara berlebihan.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 1.1 Ciri Fisik Utama Ruang Hidup Negeri Iha',
          headers: ['Unsur Alam', 'Peran bagi Masyarakat', 'Kerentanan bila Tidak Dijaga'],
          rows: [
            ['Perbukitan & Hutan', 'Sumber cengkeh, pala, buah, kayu, dan penyimpan air hujan.', 'Erosi tanah, longsor kecil, dan mengeringnya mata air.'],
            ['Sungai & Hutan Sagu', 'Air bersih harian, habitat ikan air tawar, dan pangan sagu.', 'Pencemaran limbah rumah tangga dan pendangkalan aliran.'],
            ['Pesisir & Terumbu', 'Pelindung pantai dari ombak serta lumbung ikan, lola, dan teripang.', 'Kerusakan karang, berkurangnya hasil tangkap, dan abrasi.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 15,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Peta Zona Ekologi',
    variant: 'standard',
    kicker: '1.1 Visualisasi Lanskap',
    heading: 'Lima Zona Ruang Hidup Negeri Iha',
    blocks: [
      {
        type: 'paragraph',
        text: 'Diagram berikut menampilkan potongan melintang skematis ruang hidup Negeri Iha dari pegunungan di sisi hulu hingga perairan terumbu karang di sisi hilir. Perhatikan bagaimana setiap zona memiliki jenis perlindungan adat tersendiri agar seluruh ekosistem bekerja seperti satu tubuh yang saling menopang.',
      },
      {
        type: 'diagram',
        id: 'peta-zona',
        figureLabel: 'Diagram 1.1',
        caption: 'Potongan lintang lima zona ekologi Negeri Iha beserta jenis sasi yang diterapkan pada masing-masing ruang.',
      },
      {
        type: 'paragraph',
        text: 'Dalam ekologi modern, pendekatan yang memandang daratan, sungai, dan laut sebagai satu kesatuan disebut pengelolaan dari hulu ke hilir (ridge-to-reef). Menariknya, masyarakat adat di Negeri Iha telah mempraktikkan logika ini sejak lama melalui pembagian ruang sasi yang terpadu.',
      },
    ],
  },
  {
    pageNumber: 16,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Ekosistem Pulau Kecil',
    variant: 'standard',
    kicker: '1.2 Ekologi Kepulauan',
    heading: 'Mengapa Ekosistem Pulau Kecil Bersifat Rapuh?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Berbeda dengan daratan benua yang luas, pulau kecil memiliki daya dukung ruang yang terbatas. Hutan penyangga, cadangan air tanah, daerah aliran sungai, dan terumbu karang saling berdekatan tanpa sekat yang lebar. Apabila satu unsur mengalami tekanan—misalnya air sungai tercemar atau ikan karang ditangkap sebelum dewasa—pemulihannya memerlukan waktu jauh lebih lama.',
      },
      {
        type: 'list',
        title: 'Empat Karakteristik Penting Ekosistem Pulau Kecil',
        items: [
          'Daya tampung air tawar terbatas sehingga bergantung kuat pada kelestarian hutan hulu dan rumpun sagu.',
          'Garis pantai yang panjang relatif terhadap luas daratan membuat kehidupan warga sangat erat dengan kesehatan laut.',
          'Keanekaragaman hayati yang khas namun peka terhadap perubahan suhu air, sampah plastik, dan penangkapan berlebih.',
          'Ketahanan pangan masyarakat bertumpu pada kombinasi kebun campuran (agroforestri) dan hasil pesisir yang berkelanjutan.',
        ],
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Prinsip Ridge-to-Reef (Dari Puncak ke Karang)',
        body: 'Menjaga terumbu karang tidak cukup hanya dilakukan di laut. Menjaga akar pohon di bukit agar tanah tidak terbawa hujan ke sungai adalah langkah pertama untuk memastikan air laut tetap jernih bagi pertumbuhan karang.',
      },
    ],
  },
  {
    pageNumber: 17,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Keanekaragaman Hayati',
    variant: 'standard',
    kicker: '1.2 Flora & Fauna Khas',
    heading: 'Ragam Hayati Darat, Sungai, dan Pesisir',
    blocks: [
      {
        type: 'paragraph',
        text: 'Kekayaan hayati Pulau Seram dikenal sebagai bagian dari kawasan Wallacea yang unik. Di tingkat negeri, masyarakat hidup berdampingan dengan tanaman rempah bernilai sejarah tinggi sekaligus biota laut yang menopang pangan keluarga.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 1.2 Contoh Flora dan Fauna Penting dalam Kehidupan Negeri',
          headers: ['Ruang Ekologi', 'Contoh Komoditas / Biota', 'Fungsi Ekologis & Ekonomi'],
          rows: [
            ['Kebun & Hutan', 'Cengkeh (Syzygium aromaticum), Pala (Myristica fragrans), Kelapa', 'Penahan erosi, peneduh mikroiklim, sumber penghasilan utama warga.'],
            ['Lembah Basah', 'Pohon Sagu (Metroxylon sagu), Pakis hutan, Rotan', 'Cadangan pangan pokok, penyaring alami air sungai dan rawa.'],
            ['Sungai', 'Udang air tawar, ikan sungai lokal, lumut & serasah daun', 'Penjaga rantai makanan air tawar dan indikator kejernihan air.'],
            ['Pesisir & Laut', 'Lola (Trochus niloticus), Teripang, Lamun, Ikan Karang', 'Pembersih alga, stabilisator pasir, sumber protein & ekonomi lestari.'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Perhatikan bahwa setiap jenis tanaman dan satwa tersebut memiliki masa tumbuh dan masa berkembang biak yang berbeda. Di sinilah pengetahuan adat membaca tanda alam—misalnya warna buah, ukuran cangkang lola, atau kejernihan air—menjadi sangat penting.',
      },
    ],
  },
  {
    pageNumber: 18,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Identitas Budaya & Rempah',
    variant: 'standard',
    kicker: '1.3 Jejak Sejarah & Budaya',
    heading: 'Negeri Adat Islam dan Warisan Rempah Maluku',
    blocks: [
      {
        type: 'paragraph',
        text: 'Sejarah Maluku lekat dengan julukan Kepulauan Rempah. Cengkeh dan pala sejak berabad-abad lalu menjadikan masyarakat di Pulau Seram, termasuk di Jazirah Huamual, bagian dari jaringan perdagangan dan pertukaran budaya maritim dunia. Namun di balik sejarah besar itu, kehidupan sehari-hari di negeri tetap bertumpu pada solidaritas keluarga, musyawarah di rumah adat atau baileo, serta nilai religiusitas Islam yang mengakar.',
      },
      {
        type: 'paragraph',
        text: 'Sebagai negeri adat Islam, masyarakat Negeri Iha memadukan tata krama adat (aturan keturunan, petuanan darat-laut, dan pranata kelembagaan negeri) dengan nilai-nilai keislaman. Masjid, baileo, dan ruang permukiman berdiri sebagai penanda bahwa menjaga hubungan baik dengan Tuhan (hablun minallah) dan sesama manusia (hablun minannas) berjalan seiring dengan menjaga amanah alam sekitar.',
      },
      {
        type: 'quote',
        text: '“Sejarah rempah bukan hanya kisah perdagangan masa lalu, melainkan bukti bahwa kebun dan laut Maluku telah lama dirawat oleh kearifan masyarakat setempat.”',
        attribution: 'Catatan Refleksi Ekologi Budaya',
      },
    ],
  },
  {
    pageNumber: 19,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Ruang Hidup & Gotong Royong',
    variant: 'standard',
    kicker: '1.3 Kehidupan Sosial',
    heading: 'Istilah Lokal & Kekerabatan dalam Merawat Negeri',
    blocks: [
      {
        type: 'paragraph',
        text: 'Di Maluku, wilayah desa adat disebut “negeri”. Sebuah negeri memiliki batas wilayah darat maupun pesisir yang dikenal sebagai petuanan negeri. Di dalam petuanan inilah warga berkebun, mencari ikan, mengambil sagu, dan bergotong royong (masohi) saat membangun fasilitas umum atau merawat kebun bersama.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Negeri', value: 'Kesatuan masyarakat hukum adat yang memiliki tata pemerintahan tradisional dan wilayah petuanan.' },
          { label: 'Petuanan', value: 'Ruang darat, sungai, dan laut yang menjadi wilayah tanggung jawab pengelolaan suatu negeri adat.' },
          { label: 'Baileo', value: 'Balai musyawarah adat tempat tokoh negeri dan masyarakat berkumpul mengambil keputusan penting.' },
          { label: 'Masohi', value: 'Tradisi gotong royong dan kerja bersama demi kepentingan orang banyak tanpa pamrih.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Dengan memahami keempat istilah ini, generasi muda akan menyadari bahwa aturan sasi tidak turun dari ruang kosong. Sasi lahir dari rasa memiliki bersama atas petuanan negeri yang diwariskan oleh orang tua kepada anak cucu.',
      },
    ],
  },
  {
    pageNumber: 20,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Tantangan Ekologi Modern',
    variant: 'standard',
    kicker: '1.4 Tantangan Masa Kini',
    heading: 'Tekanan Modernisasi dan Kesenjangan Pewarisan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dunia saat ini berubah dengan cepat. Kebutuhan ekonomi rumah tangga yang meningkat, masuknya peralatan tangkap modern, penggunaan bahan sekali pakai, serta arus informasi global memunculkan tantangan baru bagi kelestarian lingkungan Negeri Iha maupun pulau-pulau kecil lain di Indonesia.',
      },
      {
        type: 'list',
        title: 'Lima Tantangan yang Perlu Diperhatikan Bersama',
        items: [
          'Berkurangnya media belajar yang menceritakan pengetahuan lokal sasi dalam format yang menarik bagi pelajar.',
          'Pergeseran orientasi ekonomi jangka pendek yang terkadang mendorong pemanenan sebelum waktunya.',
          'Kesenjangan komunikasi antara tetua adat dan generasi muda mengenai makna peran Kewang dan Saniri Negeri.',
          'Pencemaran sampah plastik di aliran sungai dan garis pantai yang merusak habitat biota laut.',
          'Perubahan pola musim dan suhu laut akibat krisis iklim global yang memengaruhi jadwal panen.',
        ],
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Mengapa Buku & Digitalisasi Dibutuhkan?',
        body: 'Tantangan utama hari ini bukan karena pengetahuan sasi hilang sama sekali, melainkan karena ia masih banyak tersimpan dalam tradisi lisan. Mendokumentasikannya menjadi buku bergambar dan media digital membantu generasi muda mewarisinya secara utuh.',
      },
    ],
  },
  {
    pageNumber: 21,
    part: 'ekologi',
    chapterCode: 'BAB 1',
    chapterTitle: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    runningHeader: 'Bab 1 · Aktivitas Refleksi',
    variant: 'standard',
    kicker: '1.5 Latihan & Observasi',
    heading: 'Refleksi Bab 1: Memetakan Lingkungan Sekitarku',
    blocks: [
      {
        type: 'paragraph',
        text: 'Sebelum melangkah ke Bab 2 untuk mengenal lebih dalam makna tradisi sasi, mari luangkan waktu sejenak mengamati lingkungan tempat tinggalmu sendiri—baik kamu tinggal di Negeri Iha maupun di daerah kepulauan atau perkotaan lain.',
      },
      {
        type: 'worksheet',
        prompt: 'Jawablah pertanyaan observasi berikut di buku catatanmu atau pada ruang yang tersedia:',
        fields: [
          '1. Sebutkan tiga unsur alam (hutan/kebun, sungai, atau laut) yang paling dekat dengan rumah atau sekolahmu!',
          '2. Apa manfaat utama ketiga unsur alam tersebut bagi kehidupan keluargamu sehari-hari?',
          '3. Perubahan atau masalah lingkungan apa yang kamu lihat terjadi dalam beberapa tahun terakhir?',
          '4. Menurut pendapatmu, mengapa menjaga kebun di darat dapat memengaruhi kesehatan ikan di laut?',
        ],
        lines: 6,
      },
      {
        type: 'qr',
        data: {
          code: 'SI-01-MAP',
          title: 'Jelajah Peta Interaktif Negeri Iha',
          description: 'Lihat visualisasi tiga dimensi perbukitan Huamual, aliran sungai, dan pesisir Negeri Iha.',
          mediaType: 'Peta Interaktif',
          sampleTranscript: 'Peta interaktif menampilkan 5 titik pengamatan: Hutan Hulu, Kebun Rempah, Lembah Sagu, Permukiman & Baileo, serta Zona Terumbu Karang.',
        },
      },
    ],
  },

  // ============ BAB 2 (Pages 22–30) ============
  {
    pageNumber: 22,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Mengenal Tradisi Sasi',
    variant: 'chapter-opener',
    kicker: 'Bab 2',
    heading: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    subtitle: 'Memahami sasi sebagai pranata hukum adat, etika jeda alam, dan sistem konservasi masyarakat kepulauan yang telah teruji waktu.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Bayangkan sebuah kebun pala yang sedang mulai berbuah muda atau hamparan karang yang dipenuhi anakan ikan dan lola. Jika setiap orang memetik dan mengambil hasilnya setiap hari tanpa batas, apa yang tersisa beberapa bulan kemudian? Dari pertanyaan sederhana inilah leluhur masyarakat Maluku merumuskan sebuah kebijaksanaan besar bernama sasi.',
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Tujuan Belajar Bab 2',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) mendefinisikan pengertian sasi secara bahasa dan fungsi sosial-ekologis, (2) membedakan empat jenis sasi di Negeri Iha, dan (3) menjelaskan alasan sasi relevan sebagai model konservasi masa kini.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Kata Kunci', value: 'Sasi, Tutup Sasi, Buka Sasi, Konservasi Adat, Keberlanjutan' },
          { label: 'Nilai Inti', value: 'Menahan diri, keadilan bersama, tanggung jawab ekologis, kepatuhan adat' },
          { label: 'Wujud Nyata', value: 'Pembatasan waktu & ruang pemanfaatan sumber daya alam secara musyawarah' },
        ],
      },
    ],
  },
  {
    pageNumber: 23,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Pengertian & Filosofi Sasi',
    variant: 'standard',
    kicker: '2.1 Makna Sasi',
    heading: 'Apa Itu Sasi? Lebih dari Sekadar Larangan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Secara sederhana, sasi sering diartikan sebagai larangan adat untuk mengambil, memanen, atau memanfaatkan sumber daya alam tertentu pada wilayah dan jangka waktu yang telah disepakati. Namun, memahami sasi hanya sebagai “larangan” akan menyempitkan maknanya yang luhur. Sasi sejatinya adalah perjanjian bersama untuk memberi waktu istirahat bagi alam agar pulih, tumbuh dewasa, dan menghasilkan manfaat lebih melimpah.',
      },
      {
        type: 'paragraph',
        text: 'Di dalam sasi terdapat dua istilah kunci yang selalu berpasangan: Tutup Sasi dan Buka Sasi. Tutup sasi menandai dimulainya masa perlindungan ketika tidak seorang pun diperkenankan memanen objek yang disasikan. Sementara buka sasi menandai berakhirnya masa tunggu ketika sumber daya telah matang dan siap dipanen bersama secara tertib.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 2.1 Perbedaan Makna Tutup Sasi dan Buka Sasi',
          headers: ['Aspek', 'Tutup Sasi', 'Buka Sasi'],
          rows: [
            ['Tujuan Utama', 'Melindungi pertumbuhan & perkembangbiakan.', 'Memanfaatkan hasil yang telah matang secara adil.'],
            ['Penanda Visual', 'Pemasangan tanda sasi (janur/patok) oleh Kewang.', 'Pencabutan tanda sasi setelah izin adat & doa.'],
            ['Peran Masyarakat', 'Menahan diri, mematuhi batas, ikut mengawasi.', 'Panen raya tertib dan menjaga alat tangkap ramah alam.'],
            ['Dampak Ekologis', 'Meningkatnya populasi & kualitas hasil kebun/laut.', 'Panen melimpah tanpa merusak induk dan bibit muda.'],
          ],
        },
      },
    ],
  },
  {
    pageNumber: 24,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Filosofi Menahan Diri',
    variant: 'standard',
    kicker: '2.1 Nilai Kebudayaan',
    heading: 'Tiga Dimensi Sasi: Ekologis, Sosial, dan Spiritual',
    blocks: [
      {
        type: 'paragraph',
        text: 'Kehebatan sasi terletak pada kemampuannya menyatukan tiga dimensi penting dalam kehidupan manusia sekaligus. Itulah sebabnya sasi dapat bertahan melintasi generasi bahkan tanpa pengawasan kamera atau pagar beton yang mahal.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Dimensi Ekologis: Sasi mencegah panen dini dan eksploitasi berlebih. Pohon kelapa, cengkeh, pala, lola, teripang, dan ikan sungai memiliki kesempatan beregenerasi secara alami.',
          'Dimensi Sosial: Sasi melindungi hak warga agar tidak ada pihak yang mencuri start atau memonopoli sumber daya. Semua anggota negeri menikmati hasil buka sasi secara adil dan penuh kebersamaan.',
          'Dimensi Spiritual & Etis: Di Negeri Iha, sasi dijalankan dengan doa bersama dan keyakinan bahwa merusak amanah alam bertentangan dengan nilai agama dan kehormatan adat.',
        ],
      },
      {
        type: 'quote',
        text: '“Sasi mengajarkan keberanian paling tinggi di hadapan kelimpahan: keberanian untuk berkata ‘cukup’ dan menunggu waktu yang tepat.”',
        attribution: 'Refleksi Filosofi Sasi Maluku',
      },
    ],
  },
  {
    pageNumber: 25,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Sejarah & Tradisi Konservasi',
    variant: 'standard',
    kicker: '2.2 Akar Historis',
    heading: 'Jejak Sasi sebagai Hukum Konservasi Tertua di Maluku',
    blocks: [
      {
        type: 'paragraph',
        text: 'Berbagai catatan antropologi dan sejarah Maluku menunjukkan bahwa sasi telah hidup jauh sebelum istilah “konservasi modern” atau “pembangunan berkelanjutan” diperkenalkan dalam forum internasional. Di tengah dinamika sejarah kerajaan lokal, perjumpaan dengan Islam, hingga masa kolonial, sasi tetap beradaptasi sebagai instrumen penataan ruang hidup.',
      },
      {
        type: 'paragraph',
        text: 'Dalam konteks ilmu lingkungan kontemporer, sasi sering disejajarkan dengan konsep kawasan konservasi berbasis masyarakat (community-based resource management) dan sistem buka-tutup kawasan lindung laut (periodic marine closure). Bedanya, sasi berakar langsung pada identitas budaya, bahasa, dan keimanan pemilik wilayah.',
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Sasi di Maluku dan Praktik Serupa di Nusantara',
        body: 'Indonesia kaya akan kearifan ekologis: di Papua dikenal tradisi Sasi dan Igya Ser Hanjop, di Aceh terdapat Panglima Laot, di Bali ada Awig-Awig, dan di Sumatra Barat ada Lubuk Larangan. Semuanya membuktikan bahwa masyarakat lokal memiliki ilmu kelola alam yang luhur.',
      },
    ],
  },
  {
    pageNumber: 26,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Perbandingan Kearifan Lokal',
    variant: 'standard',
    kicker: '2.2 Perspektif Nusantara',
    heading: 'Belajar dari Sesama Penjaga Alam di Indonesia',
    blocks: [
      {
        type: 'paragraph',
        text: 'Menyandingkan sasi Negeri Iha dengan praktik konservasi adat lain di Nusantara membantu siswa memahami bahwa tradisi mereka bukanlah sesuatu yang kuno atau terisolasi, melainkan bagian dari warisan peradaban ekologis bangsa.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 2.2 Perbandingan Singkat Pranata Ekologi Adat di Indonesia',
          headers: ['Tradisi / Pranata', 'Wilayah', 'Fokus Utama Perlindungan'],
          rows: [
            ['Sasi Negeri Iha', 'Pulau Seram, Maluku', 'Darat (rempah, kelapa), laut (lola, teripang), sungai, & ketertiban negeri.'],
            ['Panglima Laot', 'Aceh', 'Hukum adat laut, wilayah tangkap, dan keselamatan nelayan.'],
            ['Lubuk Larangan', 'Sumatra Barat / Jambi', 'Zona sungai tertutup untuk pemulihan populasi ikan air tawar.'],
            ['Awig-Awig', 'Bali & Lombok', 'Aturan adat desa terkait tata ruang, air, pantai, dan harmoni sosial.'],
            ['Hutan Adat / Tana Ulen', 'Kalimantan', 'Kawasan hutan cadangan air, obat-obatan, dan keanekaragaman hayati.'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Persamaan mendasar dari semua tradisi tersebut adalah adanya musyawarah warga, pengawas adat yang dipercaya, tanda batas yang disepakati, serta kesadaran bahwa manusia harus berbagi ruang dengan alam.',
      },
    ],
  },
  {
    pageNumber: 27,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Empat Pilar Sasi Negeri Iha',
    variant: 'standard',
    kicker: '2.3 Klasifikasi Sasi',
    heading: 'Empat Pilar Sasi di Negeri Iha',
    blocks: [
      {
        type: 'paragraph',
        text: 'Keunikan Negeri Iha di Jazirah Huamual terletak pada cakupan sasi yang menyeluruh. Sasi tidak hanya berlaku di satu ruang semata, tetapi menjangkau empat domain utama kehidupan masyarakat:',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 2.3 Empat Jenis Sasi di Negeri Iha',
          headers: ['Jenis Sasi', 'Ruang / Objek', 'Contoh Tujuan Utama'],
          rows: [
            ['Sasi Darat', 'Kebun cengkeh, pala, kelapa, sagu, buah musiman, dan hutan.', 'Memastikan buah matang sempurna, mencegah pencurian, dan menjaga kesuburan pohon.'],
            ['Sasi Laut', 'Perairan pesisir, terumbu karang, lola, teripang, dan ikan karang.', 'Memulihkan stok biota laut serta melindungi ekosistem terumbu dan lamun.'],
            ['Sasi Sungai', 'Aliran sungai, mata air, rumpun sagu tepian, udang & ikan tawar.', 'Menjaga kejernihan air bersih dan kelangsungan ikan air tawar.'],
            ['Sasi Dalam Negeri', 'Lingkungan permukiman, fasilitas umum, etika pergaulan & ketertiban.', 'Menciptakan kerukunan sosial, kebersihan kampung, dan rasa aman warga.'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Keempat pilar ini akan kita bahas satu per satu dengan dilengkapi ilustrasi, diagram, profil ekologi, serta contoh penerapan edukatif pada Bab 3, Bab 4, dan Bab 5.',
      },
    ],
  },
  {
    pageNumber: 28,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Keadilan Antar-Generasi',
    variant: 'standard',
    kicker: '2.3 Etika Sosial',
    heading: 'Sasi sebagai Wujud Keadilan Antar-Generasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Salah satu pelajaran terpenting dari sasi adalah kesadaran bahwa laut dan kebun hari ini bukanlah milik penuh generasi sekarang untuk dihabiskan. Kita hanyalah pemegang amanah yang meminjam bumi dari anak cucu kita kelak.',
      },
      {
        type: 'paragraph',
        text: 'Ketika seorang tetua adat meminta masyarakat menunda memanen lola hingga cangkangnya mencapai ukuran tertentu, ia sebenarnya sedang menabung masa depan bagi anak-anak yang masih duduk di bangku sekolah dasar hari ini. Demikian pula ketika sasi kebun diterapkan, hasilnya tidak hanya menyelamatkan mutu rempah, melainkan juga sering membantu kebutuhan sosial negeri seperti masjid, pendidikan, atau keluarga yang membutuhkan.',
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Nilai Solidaritas Sosial Sasi',
        body: 'Pada banyak praktik sasi negeri di Maluku, sebagian hasil buka sasi dikelola bersama untuk kepentingan publik (kas negeri, rumah ibadah, kegiatan kepemudaan, atau santunan warga rentan).',
      },
    ],
  },
  {
    pageNumber: 29,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Peran Generasi Muda',
    variant: 'standard',
    kicker: '2.4 Pewarisan Budaya',
    heading: 'Mengapa Generasi Muda Perlu Mengenal Sasi?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Generasi muda hari ini adalah pemimpin negeri, pendidik, nelayan modern, petani rempah, dan pembuat kebijakan di masa depan. Jika mereka tumbuh tanpa mengenal sasi, ada risiko aturan adat hanya dianggap sebagai cerita masa lalu yang tidak lagi relevan.',
      },
      {
        type: 'list',
        title: 'Peran Konkret Pelajar & Pemuda dalam Melestarikan Sasi',
        items: [
          'Belajar dan mencatat kisah lisan tentang sasi dari orang tua, guru, dan pemangku adat.',
          'Menghormati tanda sasi ketika melintas di kebun, sungai, atau pesisir negeri.',
          'Memanfaatkan media digital (foto, video pendek, tulisan kreatif) untuk mengenalkan sasi secara santun.',
          'Menjaga kebersihan lingkungan sekolah dan pantai sebagai bentuk sederhana dari Sasi Dalam Negeri.',
        ],
      },
      {
        type: 'qr',
        data: {
          code: 'SI-02-STORY',
          title: 'Video Pengantar: Mengenal Sasi Negeri Iha',
          description: 'Tonton rangkuman visual mengenai makna tutup sasi dan buka sasi bagi keberlanjutan hidup di Pulau Seram.',
          mediaType: 'Video',
          sampleTranscript: 'Segmen video dokumenter (slot dokumentasi kunjungan lapangan) menampilkan bentang alam Negeri Iha dan penjelasan pengantar dari tokoh adat mengenai makna sasi.',
        },
      },
    ],
  },
  {
    pageNumber: 30,
    part: 'ekologi',
    chapterCode: 'BAB 2',
    chapterTitle: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    runningHeader: 'Bab 2 · Diskusi & Refleksi',
    variant: 'standard',
    kicker: '2.5 Aktivitas Kelas',
    heading: 'Diskusi Kelompok: “Andai Tidak Ada Sasi”',
    blocks: [
      {
        type: 'paragraph',
        text: 'Bentuklah kelompok berisi 4–5 siswa. Bacalah skenario singkat berikut, lalu diskusikan jawaban kalian bersama sebelum mempresentasikannya di depan kelas.',
      },
      {
        type: 'callout',
        tone: 'lapis',
        title: 'Skenario Diskusi',
        body: 'Di sebuah teluk pesisir, harga kerang lola dan teripang sedang naik tinggi. Sebagian orang ingin menunda sasi agar bisa menjual sebanyak-banyaknya minggu ini. Namun Kewang memperingatkan bahwa banyak biota masih terlalu kecil dan belum sempat bertelur.',
      },
      {
        type: 'worksheet',
        prompt: 'Diskusikan dan tuliskan hasil kesepakatan kelompokmu:',
        fields: [
          '1. Apa risiko yang akan terjadi setahun kemudian jika semua biota diambil minggu ini?',
          '2. Bagaimana cara membantu warga memahami pentingnya tetap menunggu waktu buka sasi?',
          '3. Nilai moral apa yang paling penting dijalankan pada situasi seperti ini?',
        ],
        lines: 6,
      },
    ],
  },
];
