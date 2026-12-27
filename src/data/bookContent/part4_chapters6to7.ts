import type { BookPage } from '../../types/book';

export const PART4_CHAPTERS_6_TO_7: BookPage[] = [
  // ============ BAB 6: KELEMBAGAAN ADAT (Pages 58–66) ============
  {
    pageNumber: 58,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Kelembagaan Adat Sasi',
    variant: 'chapter-opener',
    kicker: 'Bab 6',
    heading: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    subtitle: 'Mengenal empat perangkat utama yang memastikan aturan sasi dirumuskan secara musyawarah, diawasi dengan jujur, dan dipahami seluruh warga negeri.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Aturan lingkungan sebaik apa pun tidak akan berjalan lama tanpa manusia-manusia yang dipercaya untuk merawatnya. Kekuatan sasi di Negeri Iha tidak hanya terletak pada tanda janur di pohon atau batas lautnya, melainkan pada kelembagaan adat yang kokoh dan saling melengkapi: Raja sebagai pemimpin negeri, Saniri Negeri sebagai lembaga musyawarah, Kewang sebagai penjaga alam, dan Marinyo sebagai pewarta suara adat.',
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Tujuan Belajar Bab 6',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) menjelaskan tugas pokok Raja, Saniri Negeri, Kewang, dan Marinyo, (2) menggambarkan bagaimana keempat lembaga saling bekerja sama, serta (3) memahami prinsip sanksi edukatif dan restoratif dalam hukum adat.',
      },
    ],
  },
  {
    pageNumber: 59,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Struktur Kelembagaan Adat',
    variant: 'standard',
    kicker: '6.1 Arsitektur Tata Kelola',
    heading: 'Struktur Kelembagaan Pelaksana Sasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Diagram di bawah ini menggambarkan alur koordinasi antara pemangku adat dan masyarakat dalam menjalankan sasi Negeri Iha. Perhatikan bahwa tidak ada keputusan sepihak; semua berjalan melalui saluran musyawarah, pengawasan lapangan, dan komunikasi terbuka.',
      },
      {
        type: 'diagram',
        id: 'kelembagaan',
        figureLabel: 'Diagram 6.1',
        caption: 'Bagan relasi kerja Raja Negeri Iha, Saniri Negeri, Kewang, Marinyo, dan seluruh masyarakat adat.',
      },
      {
        type: 'paragraph',
        text: 'Keseimbangan pembagian peran ini sangat mirip dengan prinsip tata kelola modern: pembuat kebijakan (Saniri), pemimpin pengesah (Raja), pengawas teknis (Kewang), dan penyampai informasi publik (Marinyo).',
      },
    ],
  },
  {
    pageNumber: 60,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Peran Raja Negeri',
    variant: 'standard',
    kicker: '6.2 Kepemimpinan Adat',
    heading: 'Raja Negeri Iha: Pelindung Adat & Pemersatu',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dalam struktur pemerintahan negeri adat di Maluku, Raja memegang peran kepemimpinan tertinggi sekaligus pengayom masyarakat. Dalam urusan sasi, Raja tidak bertindak sendiri di luar kehendak warga, melainkan memimpin dengan semangat kebijaksanaan bersama.',
      },
      {
        type: 'list',
        title: 'Tugas Utama Raja dalam Pelaksanaan Sasi',
        items: [
          'Membuka dan mengesahkan musyawarah besar penetapan tutup sasi maupun buka sasi.',
          'Menjaga keseimbangan antara kepentingan ekonomi mendesak warga dan kelestarian jangka panjang negeri.',
          'Memberikan restu adat pada saat pemasangan maupun pencabutan tanda sasi bersama tokoh agama dan Saniri.',
          'Menjadi penengah yang adil apabila muncul perselisihan terkait batas petuanan atau hasil panen.',
        ],
      },
      {
        type: 'quote',
        text: '“Pemimpin adat yang dihormati bukan karena kekuasaannya memerintah, melainkan karena keteladanannya melindungi negeri dan mendengar suara warganya.”',
        attribution: 'Etika Kepemimpinan Negeri',
      },
    ],
  },
  {
    pageNumber: 61,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Musyawarah Saniri Negeri',
    variant: 'standard',
    kicker: '6.2 Lembaga Musyawarah',
    heading: 'Saniri Negeri: Suara Bersama di Baileo',
    blocks: [
      {
        type: 'paragraph',
        text: 'Saniri Negeri adalah badan permusyawaratan adat yang mewakili unsur-unsur masyarakat di dalam negeri. Apabila dibandingkan dengan tata negara modern, Saniri Negeri menjalankan fungsi menyerupai lembaga legislatif dan forum musyawarah desa yang merumuskan aturan bersama.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 6.1 Agenda Penting Sidang Saniri Negeri Terkait Sasi',
          headers: ['Agenda Musyawarah', 'Pertanyaan Utama yang Dibahas'],
          rows: [
            ['Penetapan Objek Sasi', 'Komoditas atau wilayah mana yang perlu dilindungi musim ini?'],
            ['Penentuan Jadwal', 'Kapan tanggal mulai tutup sasi dan perkiraan waktu buka sasi?'],
            ['Aturan & Pengecualian', 'Apakah ada pengecualian darurat (misalnya kebutuhan obat/bencana)?'],
            ['Evaluasi & Sanksi', 'Bagaimana hasil laporan Kewang dan penyelesaian jika ada pelanggaran?'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Hasil musyawarah Saniri Negeri bersifat mengikat bagi seluruh warga karena disusun secara transparan demi kemaslahatan negeri.',
      },
    ],
  },
  {
    pageNumber: 62,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Kewang Penjaga Ekologi',
    variant: 'standard',
    kicker: '6.3 Polisi Ekologi Adat',
    heading: 'Kewang: Penjaga Hutan, Sungai, dan Laut',
    blocks: [
      {
        type: 'paragraph',
        text: 'Jika sasi adalah sebuah aturan perlindungan lingkungan, maka Kewang adalah penjaga garda depannya. Istilah Kewang merujuk pada lembaga atau petugas adat yang bertanggung jawab mengawasi kelestarian kawasan darat (Kewang Darat) dan pesisir (Kewang Laut).',
      },
      {
        type: 'list',
        title: 'Tanggung Jawab Keseharian Kewang',
        items: [
          'Memeriksa tanda-tanda alam (buah mulai berputik, pertumbuhan lola, kejernihan air sungai) sebelum melapor ke Saniri.',
          'Memasang tanda sasi pada titik-titik batas strategis di kebun, sungai, atau garis pantai.',
          'Melakukan pemantauan rutin agar tidak terjadi pengambilan diam-diam atau perusakan habitat.',
          'Mendidik warga dan anak-anak mengenai batas kawasan sasi serta memberi laporan jujur saat evaluasi buka sasi.',
        ],
      },
      {
        type: 'callout',
        tone: 'forest',
        title: 'Kewang dan Generasi Muda',
        body: 'Di berbagai negeri di Maluku saat ini, muncul gerakan melibatkan pemuda dalam mendampingi patroli dan dokumentasi Kewang (sering disebut Kewang Muda) agar pengetahuan lokal tentang flora-fauna tidak terputus.',
      },
    ],
  },
  {
    pageNumber: 63,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Peran Marinyo',
    variant: 'standard',
    kicker: '6.4 Komunikasi Publik Adat',
    heading: 'Marinyo: Suara Adat dan Penyampai Titah Negeri',
    blocks: [
      {
        type: 'paragraph',
        text: 'Sebelum era pengeras suara masjid, radio, atau grup pesan ponsel, bagaimana seluruh penduduk negeri yang tersebar di bukit dan pesisir dapat mengetahui kapan sasi dimulai? Di sinilah peran mulia Marinyo.',
      },
      {
        type: 'paragraph',
        text: 'Marinyo adalah juru warta atau penyampai maklumat adat negeri. Dengan berjalan mengelilingi ruas jalan utama kampung sembari meniup tahuri (kerang tiup tradisional) sebagai penanda perhatian, Marinyo menyerukan Titah atau pengumuman resmi hasil keputusan Raja dan Saniri Negeri agar tidak ada satu pun warga yang mengaku tidak tahu.',
      },
      {
        type: 'kv',
        items: [
          { label: 'Alat Khas', value: 'Tahuri (cangkang kerang besar yang ditiup menghasilkan gema nyaring jauh ke bukit dan pantai).' },
          { label: 'Gaya Bahasa', value: 'Tegas, berirama, sopan, dan mudah dipahami lintas usia.' },
          { label: 'Fungsi Transparansi', value: 'Memastikan semua warga memiliki akses informasi yang sama mengenai batas waktu dan objek sasi.' },
        ],
      },
    ],
  },
  {
    pageNumber: 64,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Dialog Ilustratif',
    variant: 'standard',
    kicker: '6.4 Memahami Kolaborasi',
    heading: 'Ilustrasi Percakapan: Persiapan Menutup Sasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Baca cuplikan dialog edukatif berikut untuk membayangkan bagaimana keempat unsur kelembagaan adat Negeri Iha saling bersinergi secara harmonis:',
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Adegan: Musyawarah di Pelataran Baileo',
        body: 'Kewang: “Lapor kepada Bapak Raja dan Saniri, cangkang lola di tanjung mulai banyak yang muda dan karang baru perlu ketenangan.”\nSaniri Negeri: “Jika demikian, kita sepakati bersama untuk menutup sasi laut selama masa pemulihan dan mencatat batasnya dengan jelas.”\nRaja: “Baik, keputusan musyawarah kita sahkan dengan doa bersama demi kebaikan anak cucu.”\nMarinyo: “Siap, kami akan meniup tahuri dan mengumumkan ketetapan ini ke seluruh penjuru negeri petang ini.”',
      },
      {
        type: 'paragraph',
        text: 'Dialog fiktif-edukatif ini memperlihatkan bahwa hukum adat bekerja bukan dengan paksaan sepihak, melainkan melalui data lapangan, musyawarah, pengesahan, dan keterbukaan informasi.',
      },
    ],
  },
  {
    pageNumber: 65,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Sanksi Edukatif & Restoratif',
    variant: 'standard',
    kicker: '6.5 Keadilan Adat',
    heading: 'Skema Pembinaan dan Sanksi Restoratif Sasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dalam hukum adat Maluku, sanksi sasi bertujuan utama untuk mendidik pelaku dan memulihkan keseimbangan alam serta hubungan sosial—bukan sekadar menghukum atau mempermalukan. Pendekatan ini dikenal dalam ilmu hukum modern sebagai keadilan restoratif.',
      },
      {
        type: 'diagram',
        id: 'matriks-sanksi',
        figureLabel: 'Diagram 6.2',
        caption: 'Empat tingkatan pembinaan dan penyelesaian pelanggaran sasi dari teguran edukatif hingga sanksi musyawarah besar.',
      },
      {
        type: 'paragraph',
        text: 'Rincian jenis dan besaran sanksi adat spesifik yang berlaku di Negeri Iha dicatat dan divalidasi langsung bersama Raja serta Saniri Negeri.',
      },
    ],
  },
  {
    pageNumber: 66,
    part: 'kelembagaan',
    chapterCode: 'BAB 6',
    chapterTitle: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    runningHeader: 'Bab 6 · Aktivitas Peran Adat',
    variant: 'standard',
    kicker: '6.6 Latihan Bab 6',
    heading: 'Pasangkan Peran & Refleksi Kepemimpinan',
    blocks: [
      {
        type: 'table',
        data: {
          caption: 'Tabel 6.2 Latihan Menjodohkan Tugas Kelembagaan Adat',
          headers: ['Perangkat Adat', 'Tuliskan Tugas Utamanya dengan Bahasamu Sendiri'],
          rows: [
            ['Raja Negeri', '....................................................................................'],
            ['Saniri Negeri', '....................................................................................'],
            ['Kewang', '....................................................................................'],
            ['Marinyo', '....................................................................................'],
          ],
        },
      },
      {
        type: 'worksheet',
        prompt: 'Jawablah pertanyaan refleksi berikut:',
        fields: [
          'Seandainya kamu mendapat amanah menjadi Kewang Muda di sekolah atau kampungmu, tiga aturan sederhana apa yang paling ingin kamu jaga?',
        ],
        lines: 4,
      },
      {
        type: 'qr',
        data: {
          code: 'SI-06-ADAT',
          title: 'Kartu Visual 3D Perangkat Adat',
          description: 'Kenali struktur Raja, Saniri Negeri, Kewang, dan Marinyo secara interaktif melalui kartu digital.',
          mediaType: 'AR 3D',
          sampleTranscript: 'Setiap simbol perangkat adat menampilkan ringkasan tugas, sejarah peran, dan keterkaitannya dengan pelestarian lingkungan.',
        },
      },
    ],
  },

  // ============ BAB 7: PROSESI TUTUP–BUKA SASI & TITAH MARINYO (Pages 67–74) ============
  {
    pageNumber: 67,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Prosesi & Titah Marinyo',
    variant: 'chapter-opener',
    kicker: 'Bab 7',
    heading: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    subtitle: 'Menyusuri rangkaian upacara, doa, gema tahuri, kekuatan tradisi lisan, hingga sukacita panen raya yang tertib dan penuh syukur.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Ada saat-saat istimewa ketika seluruh warga negeri merasakan ikatan batin yang begitu kuat dengan alamnya. Momen itu hadir ketika gema tahuri memecah udara sore di Negeri Iha, menandai dimulainya masa Tutup Sasi atau datangnya hari yang ditunggu-tunggu: Buka Sasi. Pada detik itulah hukum adat tidak hanya tertulis di atas kertas, tetapi bergetar hidup di telinga dan hati masyarakat.',
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Tujuan Belajar Bab 7',
        body: 'Setelah mempelajari bab ini, pembaca mampu: (1) mengurutkan delapan tahap siklus tutup dan buka sasi, (2) memahami struktur lisan dan makna Titah Marinyo, serta (3) menghargai nilai kebersamaan dalam panen raya buka sasi.',
      },
    ],
  },
  {
    pageNumber: 68,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Siklus Delapan Tahap',
    variant: 'standard',
    kicker: '7.1 Alur Siklus',
    heading: 'Siklus Delapan Tahap Tutup dan Buka Sasi',
    blocks: [
      {
        type: 'paragraph',
        text: 'Pelaksanaan sasi bukanlah kejadian satu hari, melainkan sebuah siklus berkelanjutan yang dimulai dari pengamatan alam hingga evaluasi hasil panen demi musim berikutnya.',
      },
      {
        type: 'diagram',
        id: 'siklus-sasi',
        figureLabel: 'Diagram 7.1',
        caption: 'Rangkaian delapan tahap berulang yang menjaga keberlanjutan praktik Sasi di Negeri Iha.',
      },
      {
        type: 'paragraph',
        text: 'Perhatikan tahap ke-8 (Evaluasi): melalui laporan Kewang, masyarakat negeri terus belajar apakah masa tutup sasi kemarin sudah cukup panjang atau perlu disesuaikan menghadapi perubahan cuaca.',
      },
    ],
  },
  {
    pageNumber: 69,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Pelat Ilustrasi Prosesi',
    variant: 'plate',
    kicker: 'Pelat Visual 7.1',
    heading: 'Musyawarah & Maklumat Tutup Sasi di Baileo',
    blocks: [
      {
        type: 'illustration',
        id: 'ceremony',
        figureLabel: 'Gambar 7.1',
        caption: 'Ilustrasi suasana prosesi tutup sasi di pelataran Baileo: para tetua adat, Kewang, tanda janur kelapa, dan Marinyo yang membawa cangkang tahuri.',
      },
      {
        type: 'paragraph',
        text: 'Kesederhanaan busana adat, posisi berdiri yang sejajar dalam musyawarah, serta kehadiran tanda alam menciptakan suasana khidmat yang mengikat rasa hormat warga.',
      },
    ],
  },
  {
    pageNumber: 70,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Pra-Ritual & Doa',
    variant: 'standard',
    kicker: '7.1 Rangkaian Tutup Sasi',
    heading: 'Persiapan, Doa Bersama & Pemasangan Tanda',
    blocks: [
      {
        type: 'paragraph',
        text: 'Sebelum tanda sasi diikatkan di pohon atau dipancangkan di pesisir, terdapat langkah-langkah persiapan yang dijalankan dengan penuh tata krama:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Pemeriksaan kondisi sumber daya oleh Kewang untuk memastikan kelayakan waktu tutup sasi.',
          'Sidang Saniri Negeri guna menyepakati batas kawasan, jenis komoditas, durasi, dan aturan penjagaan.',
          'Pembacaan doa bersama oleh tokoh agama agar kawasan yang dijaga diberi keberkahan, kesuburan, dan keselamatan.',
          'Pengumuman resmi oleh Marinyo ke seluruh penjuru kampung setelah tiupan tahuri.',
          'Pemasangan tanda sasi dari janur kelapa muda di pintu masuk kebun, tepi sungai, atau batas laut.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Perpaduan antara musyawarah sosial dan doa keagamaan inilah yang membuat warga Negeri Iha memandang kepatuhan terhadap sasi bukan semata rasa takut pada denda, melainkan bagian dari tanggung jawab moral kepada Tuhan dan sesama.',
      },
    ],
  },
  {
    pageNumber: 71,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Titah Marinyo',
    variant: 'standard',
    kicker: '7.2 Tradisi Lisan',
    heading: 'Gema Tahuri dan Struktur Titah Marinyo',
    blocks: [
      {
        type: 'paragraph',
        text: 'Titah Marinyo adalah contoh indah tradisi lisan Indonesia yang berfungsi langsung sebagai instrumen hukum lingkungan. Ketika suara tahuri terdengar menggema, warga menghentikan aktivitas sejenak untuk menyimak pesan yang dibawakan.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 7.1 Struktur Umum Penyampaian Titah Marinyo',
          headers: ['Bagian Titah', 'Isi Utama Pesan'],
          rows: [
            ['Pembuka / Panggilan', 'Tiupan tahuri berirama dan sapaan hormat kepada seluruh masyarakat negeri.'],
            ['Sumber Ketetapan', 'Penegasan bahwa pengumuman berasal dari keputusan Raja dan Saniri Negeri.'],
            ['Substansi Larangan / Izin', 'Penjelasan tegas objek yang disasikan, batas ruang, dan tanggal berlaku.'],
            ['Pesan Moral & Sanksi', 'Imbauan menjaga amanah bersama serta pengingat konsekuensi pelanggaran.'],
            ['Penutup', 'Harapan keselamatan dan keberkahan bagi seluruh warga negeri.'],
          ],
        },
      },
      {
        type: 'callout',
        tone: 'bronze',
        title: 'Slot Transkripsi Otentik',
        body: '[Teks lengkap Titah Marinyo dalam bahasa lokal/Indonesia beserta terjemahannya akan disematkan di halaman ini setelah perekaman audio lapangan dan izin validasi pemangku adat Negeri Iha.]',
      },
    ],
  },
  {
    pageNumber: 72,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Dokumentasi Audio Lisan',
    variant: 'standard',
    kicker: '7.2 Pelestarian Suara',
    heading: 'Mendengar Langsung Warisan Lisan Leluhur',
    blocks: [
      {
        type: 'paragraph',
        text: 'Intonasi, jeda napas, dan irama suara tahuri tidak mungkin ditangkap sepenuhnya hanya melalui huruf tercetak. Karena itu, proyek “Sasi Interaktif” menempatkan perekaman audio Titah Marinyo sebagai salah satu aset dokumentasi budaya paling berharga.',
      },
      {
        type: 'qr',
        data: {
          code: 'SI-07-TITAH',
          title: 'Audio Interaktif: Titah Marinyo & Tahuri',
          description: 'Putar rekaman audio Titah Marinyo beserta terjemahan teks berjalan dalam Bahasa Indonesia.',
          mediaType: 'Audio',
          sampleTranscript: '[Pratinjau Format Audio] Suara tiupan tahuri pembuka (3 kali) diikuti penyampaian maklumat adat oleh Marinyo mengenai dimulainya masa tutup sasi, objek yang dilindungi, serta ajakan mematuhi kesepakatan bersama.',
        },
      },
      {
        type: 'list',
        title: 'Mengapa Rekaman Audio Penting bagi Sekolah?',
        items: [
          'Membantu siswa di luar maupun di dalam Negeri Iha merasakan wibawa tradisi lisan Maluku secara nyata.',
          'Menjaga kelestarian pelafalan istilah lokal asli yang jarang ditemukan dalam kamus modern.',
          'Menjadi arsip budaya yang aman bagi generasi masa depan ketika penutur senior kian terbatas.',
        ],
      },
    ],
  },
  {
    pageNumber: 73,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Buka Sasi & Panen Raya',
    variant: 'standard',
    kicker: '7.3 Sukacita Bersama',
    heading: 'Buka Sasi: Hari Panen Penuh Syukur & Keadilan',
    blocks: [
      {
        type: 'paragraph',
        text: 'Setelah berbulan-bulan warga bersabar menahan diri, tibalah momen yang paling dinantikan: Buka Sasi. Tanda janur dibuka dengan tertib seusai doa syukur dan izin resmi dari Raja serta perangkat adat. Suasana kampung biasanya berubah menjadi hidup dan penuh kegembiraan.',
      },
      {
        type: 'paragraph',
        text: 'Namun, kegembiraan buka sasi tidak berarti bebas merusak alam. Pada hari panen raya tersebut, Kewang tetap mengingatkan warga agar memanen secukupnya, meninggalkan induk biota laut yang masih produktif, menjaga dahan pohon rempah agar tidak patah, dan memungut kembali sampah yang terbawa ke kebun atau pantai.',
      },
      {
        type: 'quote',
        text: '“Panen raya yang paling membahagiakan bukan yang mengambil habis hari ini, melainkan yang meninggalkan cukup alasan untuk bersyukur pada musim berikutnya.”',
        attribution: 'Makna Buka Sasi Negeri Iha',
      },
    ],
  },
  {
    pageNumber: 74,
    part: 'kelembagaan',
    chapterCode: 'BAB 7',
    chapterTitle: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    runningHeader: 'Bab 7 · Distribusi & Evaluasi',
    variant: 'standard',
    kicker: '7.3 Berbagi Manfaat',
    heading: 'Berbagi Hasil dan Menyiapkan Musim Berikutnya',
    blocks: [
      {
        type: 'paragraph',
        text: 'Pada sasi yang menyangkut sumber daya milik bersama negeri, sebagian hasil panen sering kali disisihkan untuk keperluan sosial masyarakat. Praktik ini mengajarkan nilai filantropi dan solidaritas langsung kepada anak-anak sejak kecil.',
      },
      {
        type: 'table',
        data: {
          caption: 'Tabel 7.2 Manfaat Sosial-Ekonomi yang Tumbuh dari Buka Sasi',
          headers: ['Penerima Manfaat', 'Contoh Bentuk Pemanfaatan'],
          rows: [
            ['Rumah Tangga Warga', 'Tambahan pangan bergizi dan penghasilan untuk kebutuhan keluarga/sekolah.'],
            ['Kas & Fasilitas Negeri', 'Perawatan masjid, sekolah, balai adat, jalan lingkungan, atau air bersih.'],
            ['Warga Membutuhkan', 'Berbagi hasil panen kepada lansia, yatim, atau keluarga yang sedang kesusahan.'],
            ['Alam Itu Sendiri', 'Evaluasi bersama untuk menetapkan waktu penutupan siklus berikutnya.'],
          ],
        },
      },
      {
        type: 'worksheet',
        prompt: 'Refleksi Bab 7:',
        fields: [
          'Menurutmu, mengapa suara tahuri dan pengumuman langsung Marinyo masih terasa bermakna meski zaman sekarang sudah ada ponsel?',
        ],
        lines: 4,
      },
    ],
  },
];
